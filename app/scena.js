var VoloScena=(()=>{var hc=Object.defineProperty,ev=Object.defineProperties,iv=Object.getOwnPropertyDescriptor,nv=Object.getOwnPropertyDescriptors,sv=Object.getOwnPropertyNames,Ip=Object.getOwnPropertySymbols;var Dp=Object.prototype.hasOwnProperty,rv=Object.prototype.propertyIsEnumerable;var Lp=(s,t,e)=>t in s?hc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e,oe=(s,t)=>{for(var e in t||(t={}))Dp.call(t,e)&&Lp(s,e,t[e]);if(Ip)for(var e of Ip(t))rv.call(t,e)&&Lp(s,e,t[e]);return s},Ue=(s,t)=>ev(s,nv(t));var Np=(s,t)=>{for(var e in t)hc(s,e,{get:t[e],enumerable:!0})},av=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of sv(t))!Dp.call(s,n)&&n!==e&&hc(s,n,{get:()=>t[n],enumerable:!(i=iv(t,n))||i.enumerable});return s};var ov=s=>av(hc({},"__esModule",{value:!0}),s);var u1={};Np(u1,{creaScena:()=>c1});var zi={};Np(zi,{ACESFilmicToneMapping:()=>yh,AddEquation:()=>Nn,AddOperation:()=>Df,AdditiveAnimationBlendMode:()=>Ph,AdditiveBlending:()=>Ps,AgXToneMapping:()=>Mh,AlphaFormat:()=>Rh,AlwaysCompare:()=>Nh,AlwaysDepth:()=>ao,AlwaysStencilFunc:()=>kf,AmbientLight:()=>sl,AnimationAction:()=>pl,AnimationClip:()=>ws,AnimationLoader:()=>wu,AnimationMixer:()=>zu,AnimationObjectGroup:()=>Bu,AnimationUtils:()=>Tu,ArcCurve:()=>Ro,ArrayCamera:()=>ul,ArrowHelper:()=>oh,AttachedBindMode:()=>au,Audio:()=>dl,AudioAnalyser:()=>Ou,AudioContext:()=>va,AudioListener:()=>Uu,AudioLoader:()=>Du,AxesHelper:()=>lh,BackSide:()=>ui,BasicDepthPacking:()=>Vf,BasicShadowMap:()=>n0,BatchedMesh:()=>So,BezierInterpolant:()=>tl,Bone:()=>Kr,BooleanKeyframeTrack:()=>Ln,Box2:()=>ml,Box3:()=>ti,Box3Helper:()=>rh,BoxGeometry:()=>qi,BoxHelper:()=>sh,BufferAttribute:()=>Wt,BufferGeometry:()=>Ht,BufferGeometryLoader:()=>cl,ByteType:()=>Eh,Cache:()=>hn,Camera:()=>vn,CameraHelper:()=>nh,CanvasTexture:()=>Qn,CapsuleGeometry:()=>pn,CatmullRomCurve3:()=>Co,CineonToneMapping:()=>_h,CircleGeometry:()=>To,ClampToEdgeWrapping:()=>di,Clock:()=>qu,Color:()=>pt,ColorKeyframeTrack:()=>da,ColorManagement:()=>xe,Compatibility:()=>H0,CompressedArrayTexture:()=>Mu,CompressedCubeTexture:()=>Su,CompressedTexture:()=>tr,CompressedTextureLoader:()=>Au,ConeGeometry:()=>Ms,ConstantAlphaFactor:()=>Pf,ConstantColorFactor:()=>Rf,Controls:()=>uh,CubeCamera:()=>ur,CubeDepthTexture:()=>ta,CubeReflectionMapping:()=>nn,CubeRefractionMapping:()=>Un,CubeTexture:()=>ys,CubeTextureLoader:()=>Ru,CubicBezierCurve:()=>ia,CubicBezierCurve3:()=>Po,CubicInterpolant:()=>Qo,CullFaceBack:()=>fh,CullFaceFront:()=>pf,CullFaceFrontBack:()=>i0,CullFaceNone:()=>ff,Curve:()=>Oi,CurvePath:()=>Lo,CustomBlending:()=>ss,CustomToneMapping:()=>ya,CylinderGeometry:()=>mn,Cylindrical:()=>Yu,Data3DTexture:()=>Jn,DataArrayTexture:()=>Zs,DataTexture:()=>ei,DataTextureLoader:()=>Cu,DataUtils:()=>xa,DecrementStencilOp:()=>x0,DecrementWrapStencilOp:()=>y0,DefaultLoadingManager:()=>np,DepthFormat:()=>dn,DepthStencilFormat:()=>yn,DepthTexture:()=>tn,DetachedBindMode:()=>Nf,DirectionalLight:()=>cr,DirectionalLightHelper:()=>ih,DiscreteInterpolant:()=>jo,DodecahedronGeometry:()=>wo,DoubleSide:()=>Ze,DstAlphaFactor:()=>bf,DstColorFactor:()=>Tf,DynamicCopyUsage:()=>N0,DynamicDrawUsage:()=>Bn,DynamicReadUsage:()=>I0,EdgesGeometry:()=>Ao,EllipseCurve:()=>er,EqualCompare:()=>Xf,EqualDepth:()=>lo,EqualStencilFunc:()=>E0,EquirectangularReflectionMapping:()=>fr,EquirectangularRefractionMapping:()=>pr,Euler:()=>Ui,EventDispatcher:()=>Ni,ExternalTexture:()=>ea,ExtrudeGeometry:()=>Fo,FileLoader:()=>en,Float16BufferAttribute:()=>gu,Float32BufferAttribute:()=>wt,FloatType:()=>ii,Fog:()=>go,FogExp2:()=>mo,FramebufferTexture:()=>yu,FrontSide:()=>ns,Frustum:()=>Pn,FrustumArray:()=>Qr,GLBufferAttribute:()=>ku,GLSL1:()=>F0,GLSL3:()=>Uh,GreaterCompare:()=>Yf,GreaterDepth:()=>uo,GreaterEqualCompare:()=>Dh,GreaterEqualDepth:()=>co,GreaterEqualStencilFunc:()=>R0,GreaterStencilFunc:()=>w0,GridHelper:()=>th,Group:()=>pi,HTMLTexture:()=>bu,HalfFloatType:()=>Qe,HemisphereLight:()=>or,HemisphereLightHelper:()=>ju,IcosahedronGeometry:()=>Oo,ImageBitmapLoader:()=>Lu,ImageLoader:()=>As,ImageUtils:()=>po,IncrementStencilOp:()=>v0,IncrementWrapStencilOp:()=>_0,InstancedBufferAttribute:()=>gi,InstancedBufferGeometry:()=>is,InstancedInterleavedBuffer:()=>ll,InstancedMesh:()=>Mo,Int16BufferAttribute:()=>pu,Int32BufferAttribute:()=>mu,Int8BufferAttribute:()=>hu,IntType:()=>xl,InterleavedBuffer:()=>_s,InterleavedBufferAttribute:()=>$n,Interpolant:()=>ts,InterpolateBezier:()=>ou,InterpolateDiscrete:()=>Wr,InterpolateLinear:()=>fo,InterpolateSmooth:()=>to,InterpolationSamplingMode:()=>z0,InterpolationSamplingType:()=>B0,InvertStencilOp:()=>M0,KeepStencilOp:()=>eo,KeyframeTrack:()=>Ri,LOD:()=>xo,LatheGeometry:()=>Bo,Layers:()=>Js,LessCompare:()=>qf,LessDepth:()=>oo,LessEqualCompare:()=>Lh,LessEqualDepth:()=>Xs,LessEqualStencilFunc:()=>T0,LessStencilFunc:()=>b0,Light:()=>gn,LightProbe:()=>al,LightShadow:()=>lr,Line:()=>fn,Line3:()=>Ju,LineBasicMaterial:()=>li,LineCurve:()=>na,LineCurve3:()=>Io,LineDashedMaterial:()=>Ko,LineLoop:()=>bo,LineSegments:()=>Ai,LinearFilter:()=>le,LinearInterpolant:()=>ha,LinearMipMapLinearFilter:()=>l0,LinearMipMapNearestFilter:()=>o0,LinearMipmapLinearFilter:()=>Bi,LinearMipmapNearestFilter:()=>bh,LinearSRGBColorSpace:()=>Wi,LinearToneMapping:()=>vh,LinearTransfer:()=>Xr,Loader:()=>vi,LoaderUtils:()=>ga,LoadingManager:()=>pa,LoopOnce:()=>Uf,LoopPingPong:()=>Of,LoopRepeat:()=>Ff,MOUSE:()=>t0,Material:()=>Ke,MaterialBlending:()=>s0,MaterialLoader:()=>ol,MathUtils:()=>jf,Matrix2:()=>Zu,Matrix3:()=>ee,Matrix4:()=>Bt,MaxEquation:()=>_f,Mesh:()=>Zt,MeshBasicMaterial:()=>ji,MeshDepthMaterial:()=>Ts,MeshDistanceMaterial:()=>ua,MeshLambertMaterial:()=>Jo,MeshMatcapMaterial:()=>$o,MeshNormalMaterial:()=>Zo,MeshPhongMaterial:()=>Xo,MeshPhysicalMaterial:()=>sr,MeshStandardMaterial:()=>Es,MeshToonMaterial:()=>Yo,MinEquation:()=>xf,MirroredRepeatWrapping:()=>kr,MixOperation:()=>Lf,MultiplyBlending:()=>mh,MultiplyOperation:()=>_a,NearestFilter:()=>Ce,NearestMipMapLinearFilter:()=>a0,NearestMipMapNearestFilter:()=>r0,NearestMipmapLinearFilter:()=>vl,NearestMipmapNearestFilter:()=>Ma,NeutralToneMapping:()=>Sh,NeverCompare:()=>Wf,NeverDepth:()=>ro,NeverStencilFunc:()=>S0,NoBlending:()=>Cs,NoColorSpace:()=>On,NoNormalPacking:()=>d0,NoToneMapping:()=>_n,NormalAnimationBlendMode:()=>tc,NormalBlending:()=>dr,NormalGAPacking:()=>p0,NormalRGPacking:()=>f0,NotEqualCompare:()=>Zf,NotEqualDepth:()=>ho,NotEqualStencilFunc:()=>A0,NumberKeyframeTrack:()=>rr,Object3D:()=>Re,ObjectLoader:()=>Iu,ObjectSpaceNormalMap:()=>Gf,OctahedronGeometry:()=>la,OneFactor:()=>xn,OneMinusConstantAlphaFactor:()=>If,OneMinusConstantColorFactor:()=>Cf,OneMinusDstAlphaFactor:()=>Ef,OneMinusDstColorFactor:()=>wf,OneMinusSrcAlphaFactor:()=>rs,OneMinusSrcColorFactor:()=>Sf,OrthographicCamera:()=>es,PCFShadowMap:()=>Rs,PCFSoftShadowMap:()=>mf,PMREMGenerator:()=>vr,Path:()=>Ss,PerspectiveCamera:()=>He,Plane:()=>Li,PlaneGeometry:()=>ci,PlaneHelper:()=>ah,PointLight:()=>nl,PointLightHelper:()=>Qu,Points:()=>js,PointsMaterial:()=>jr,PolarGridHelper:()=>eh,PolyhedronGeometry:()=>jn,PositionalAudio:()=>Fu,PropertyBinding:()=>Ae,PropertyMixer:()=>fl,QuadraticBezierCurve:()=>sa,QuadraticBezierCurve3:()=>ra,Quaternion:()=>Ge,QuaternionKeyframeTrack:()=>ar,QuaternionLinearInterpolant:()=>el,R11_EAC_Format:()=>Il,RED_GREEN_RGTC2_Format:()=>Ra,RED_RGTC1_Format:()=>Kl,REVISION:()=>df,RG11_EAC_Format:()=>Aa,RGBADepthPacking:()=>Ih,RGBAFormat:()=>mi,RGBAIntegerFormat:()=>bl,RGBA_ASTC_10x10_Format:()=>ql,RGBA_ASTC_10x5_Format:()=>Gl,RGBA_ASTC_10x6_Format:()=>kl,RGBA_ASTC_10x8_Format:()=>Wl,RGBA_ASTC_12x10_Format:()=>Xl,RGBA_ASTC_12x12_Format:()=>Yl,RGBA_ASTC_4x4_Format:()=>Nl,RGBA_ASTC_5x4_Format:()=>Ul,RGBA_ASTC_5x5_Format:()=>Fl,RGBA_ASTC_6x5_Format:()=>Ol,RGBA_ASTC_6x6_Format:()=>Bl,RGBA_ASTC_8x5_Format:()=>zl,RGBA_ASTC_8x6_Format:()=>Hl,RGBA_ASTC_8x8_Format:()=>Vl,RGBA_BPTC_Format:()=>Zl,RGBA_ETC2_EAC_Format:()=>Pl,RGBA_PVRTC_2BPPV1_Format:()=>Al,RGBA_PVRTC_4BPPV1_Format:()=>wl,RGBA_S3TC_DXT1_Format:()=>Ea,RGBA_S3TC_DXT3_Format:()=>Ta,RGBA_S3TC_DXT5_Format:()=>wa,RGBDepthPacking:()=>u0,RGBFormat:()=>Ch,RGBIntegerFormat:()=>c0,RGB_BPTC_SIGNED_Format:()=>Jl,RGB_BPTC_UNSIGNED_Format:()=>$l,RGB_ETC1_Format:()=>Rl,RGB_ETC2_Format:()=>Cl,RGB_PVRTC_2BPPV1_Format:()=>Tl,RGB_PVRTC_4BPPV1_Format:()=>El,RGB_S3TC_DXT1_Format:()=>ba,RGDepthPacking:()=>h0,RGFormat:()=>Mn,RGIntegerFormat:()=>Sl,RawShaderMaterial:()=>ca,Ray:()=>Kn,Raycaster:()=>Wu,RectAreaLight:()=>rl,RedFormat:()=>Ml,RedIntegerFormat:()=>Sa,ReinhardToneMapping:()=>xh,RenderObjectRefreshType:()=>V0,RenderTarget:()=>Jr,RenderTarget3D:()=>Hu,RepeatWrapping:()=>Qi,ReplaceStencilOp:()=>g0,ReverseSubtractEquation:()=>vf,RingGeometry:()=>nr,SIGNED_R11_EAC_Format:()=>Ll,SIGNED_RED_GREEN_RGTC2_Format:()=>jl,SIGNED_RED_RGTC1_Format:()=>Ql,SIGNED_RG11_EAC_Format:()=>Dl,SRGBColorSpace:()=>qe,SRGBTransfer:()=>Te,Scene:()=>Fi,ShaderChunk:()=>se,ShaderLib:()=>Sn,ShaderMaterial:()=>ce,ShadowMaterial:()=>qo,Shape:()=>bs,ShapeGeometry:()=>zo,ShapePath:()=>ch,ShapeUtils:()=>Ki,ShortType:()=>Th,Skeleton:()=>yo,SkeletonHelper:()=>Ku,SkinnedMesh:()=>_o,Source:()=>lu,Sphere:()=>$e,SphereGeometry:()=>In,Spherical:()=>Xu,SphericalHarmonics3:()=>ma,SplineCurve:()=>aa,SpotLight:()=>il,SpotLightHelper:()=>$u,Sprite:()=>vo,SpriteMaterial:()=>$r,SrcAlphaFactor:()=>gh,SrcAlphaSaturateFactor:()=>Af,SrcColorFactor:()=>Mf,StaticCopyUsage:()=>D0,StaticDrawUsage:()=>ec,StaticReadUsage:()=>P0,StereoCamera:()=>Nu,StreamCopyUsage:()=>U0,StreamDrawUsage:()=>C0,StreamReadUsage:()=>L0,StringKeyframeTrack:()=>Dn,SubtractEquation:()=>gf,SubtractiveBlending:()=>ph,TOUCH:()=>e0,TangentSpaceNormalMap:()=>Fn,TetrahedronGeometry:()=>Ho,Texture:()=>Oe,TextureLoader:()=>Pu,TextureSource:()=>ki,TextureUtils:()=>hh,Timer:()=>hl,TimestampQuery:()=>O0,TorusGeometry:()=>Vo,TorusKnotGeometry:()=>Go,Triangle:()=>xs,TriangleFanDrawMode:()=>Hf,TriangleStripDrawMode:()=>zf,TrianglesDrawMode:()=>Bf,TubeGeometry:()=>ko,UVMapping:()=>gl,Uint16BufferAttribute:()=>Ks,Uint32BufferAttribute:()=>Qs,Uint8BufferAttribute:()=>du,Uint8ClampedBufferAttribute:()=>fu,Uniform:()=>Vu,UniformsGroup:()=>Gu,UniformsLib:()=>At,UniformsUtils:()=>ip,UnsignedByteType:()=>xi,UnsignedInt101111Type:()=>Ah,UnsignedInt248Type:()=>Is,UnsignedInt5999Type:()=>wh,UnsignedIntType:()=>Ci,UnsignedShort4444Type:()=>_l,UnsignedShort5551Type:()=>yl,UnsignedShortType:()=>mr,VSMShadowMap:()=>hr,Vector2:()=>tt,Vector3:()=>A,Vector4:()=>pe,VectorKeyframeTrack:()=>fa,VideoFrameTexture:()=>_u,VideoTexture:()=>Eo,WebGL3DRenderTarget:()=>uu,WebGLArrayRenderTarget:()=>cu,WebGLCoordinateSystem:()=>Di,WebGLCubeRenderTarget:()=>Pa,WebGLRenderTarget:()=>De,WebGLRenderer:()=>rc,WebGLUtils:()=>Fg,WebGPUCoordinateSystem:()=>gs,WebXRController:()=>$s,WireframeGeometry:()=>Wo,WrapAroundEnding:()=>qr,ZeroCurvatureEnding:()=>ps,ZeroFactor:()=>yf,ZeroSlopeEnding:()=>ms,ZeroStencilOp:()=>m0,createCanvasElement:()=>Jf,error:()=>zt,getConsoleFunction:()=>q0,log:()=>Zr,setConsoleFunction:()=>W0,warn:()=>bt,warnOnce:()=>fi});var df="188",t0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},e0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ff=0,fh=1,pf=2,i0=3,n0=0,Rs=1,mf=2,hr=3,ns=0,ui=1,Ze=2,Cs=0,dr=1,Ps=2,ph=3,mh=4,ss=5,s0=6,Nn=100,gf=101,vf=102,xf=103,_f=104,yf=200,xn=201,Mf=202,Sf=203,gh=204,rs=205,bf=206,Ef=207,Tf=208,wf=209,Af=210,Rf=211,Cf=212,Pf=213,If=214,ro=0,ao=1,oo=2,Xs=3,lo=4,co=5,uo=6,ho=7,_a=0,Lf=1,Df=2,_n=0,vh=1,xh=2,_h=3,yh=4,ya=5,Mh=6,Sh=7,au="attached",Nf="detached",gl=300,nn=301,Un=302,fr=303,pr=304,Qi=1e3,di=1001,kr=1002,Ce=1003,Ma=1004,r0=1004,vl=1005,a0=1005,le=1006,bh=1007,o0=1007,Bi=1008,l0=1008,xi=1009,Eh=1010,Th=1011,mr=1012,xl=1013,Ci=1014,ii=1015,Qe=1016,_l=1017,yl=1018,Is=1020,wh=35902,Ah=35899,Rh=1021,Ch=1022,mi=1023,dn=1026,yn=1027,Ml=1028,Sa=1029,Mn=1030,Sl=1031,c0=1032,bl=1033,ba=33776,Ea=33777,Ta=33778,wa=33779,El=35840,Tl=35841,wl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,Aa=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,Hl=37814,Vl=37815,Gl=37816,kl=37817,Wl=37818,ql=37819,Xl=37820,Yl=37821,Zl=36492,Jl=36494,$l=36495,Kl=36283,Ql=36284,Ra=36285,jl=36286,Uf=2200,Ff=2201,Of=2202,Wr=2300,fo=2301,to=2302,ou=2303,ps=2400,ms=2401,qr=2402,tc=2500,Ph=2501,Bf=0,zf=1,Hf=2,Vf=3200,Ih=3201,u0=3202,h0=3203,Fn=0,Gf=1,On="",qe="srgb",Wi="srgb-linear",Xr="linear",Te="srgb",d0="",f0="rg",p0="ga",m0=0,eo=7680,g0=7681,v0=7682,x0=7683,_0=34055,y0=34056,M0=5386,S0=512,b0=513,E0=514,T0=515,w0=516,A0=517,R0=518,kf=519,Wf=512,qf=513,Xf=514,Lh=515,Yf=516,Zf=517,Dh=518,Nh=519,ec=35044,Bn=35048,C0=35040,P0=35045,I0=35049,L0=35041,D0=35046,N0=35050,U0=35042,F0="100",Uh="300 es",Di=2e3,gs=2001,O0={COMPUTE:"compute",RENDER:"render"},B0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},z0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},H0={TEXTURE_COMPARE:"depthTextureCompare"},V0={NONE:0,SHARED:1,FULL:2};function lv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Up(s,t){let e=s.length;for(s.push(t);e>0;){let i=e-1>>1;if(s[i]<=t)break;s[e]=s[i],e=i}s[e]=t}function Fp(s){let t=s[0],e=s.pop(),i=s.length;if(i===0)return t;let n=0,r;for(;(r=2*n+1)<i&&(r+1<i&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[n]=s[r],n=r;return s[n]=e,t}var G0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(G0.Float16Array=Float16Array);function Hr(s,t){return new G0[s](t)}function k0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jf(){let s=Yr("canvas");return s.style.display="block",s}var Op={},vs=null;function W0(s){vs=s}function q0(){return vs}function Zr(...s){let t="THREE."+s.shift();vs?vs("log",t,...s):console.log(t,...s)}function X0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function bt(...s){s=X0(s);let t="THREE."+s.shift();if(vs)vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=X0(s);let t="THREE."+s.shift();if(vs)vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fi(...s){let t=s.join(" ");t in Op||(Op[t]=!0,bt(...s))}function Y0(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Z0={[ro]:ro,[oo]:uo,[lo]:lo,[Xs]:co,[ao]:ao,[uo]:oo,[ho]:ho,[co]:Xs},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,qs=Math.PI/180,Ys=180/Math.PI;function sn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mi[s&255]+Mi[s>>8&255]+Mi[s>>16&255]+Mi[s>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function $f(s,t){return(s%t+t)%t}function cv(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function uv(s,t,e){return s!==t?(e-s)/(t-s):0}function io(s,t,e){return(1-e)*s+e*t}function hv(s,t,e,i){return io(s,t,1-Math.exp(-e*i))}function dv(s,t=1){return t-Math.abs($f(s,t*2)-t)}function fv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function pv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function mv(s,t){return s+Math.floor(Math.random()*(t-s+1))}function gv(s,t){return s+Math.random()*(t-s)}function vv(s){return s*(.5-Math.random())}function xv(s){s!==void 0&&(Bp=s);let t=Bp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _v(s){return s*qs}function yv(s){return s*Ys}function Mv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Sv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ic(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bv(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*u,o*c);break;default:bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Fh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var jf={DEG2RAD:qs,RAD2DEG:Ys,generateUUID:sn,clamp:Qt,euclideanModulo:$f,mapLinear:cv,inverseLerp:uv,lerp:io,damp:hv,pingpong:dv,smoothstep:fv,smootherstep:pv,randInt:mv,randFloat:gv,randFloatSpread:vv,seededRandom:xv,degToRad:_v,radToDeg:yv,isPowerOfTwo:Mv,ceilPowerOfTwo:Sv,floorPowerOfTwo:ic,setQuaternionFromProperEuler:bv,normalize:Qf,denormalize:Kf},ap=class ap{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ap.prototype.isVector2=!0;var tt=ap,Ge=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),h=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},op=class op{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return md.copy(this).projectOnVector(t),this.sub(md)}reflect(t){return this.sub(md.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};op.prototype.isVector3=!0;var A=op,md=new A,zp=new Ge,lp=class lp{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],y=n[1],_=n[4],M=n[7],w=n[2],b=n[5],x=n[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*_+l*b,r[6]=a*g+o*M+l*x,r[1]=c*v+u*y+d*w,r[4]=c*m+u*_+d*b,r[7]=c*g+u*M+d*x,r[2]=h*v+f*y+p*w,r[5]=h*m+f*_+p*b,r[8]=h*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+i*h+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(n*c-u*i)*v,t[2]=(o*i-n*a)*v,t[3]=h*v,t[4]=(u*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gd.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gd.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lp.prototype.isMatrix3=!0;var ee=lp,gd=new ee,Hp=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ev(){let s={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(n.r=Zn(n.r),n.g=Zn(n.g),n.b=Zn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(n.r=Gr(n.r),n.g=Gr(n.g),n.b=Gr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?Xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Wi]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:Hp,fromXYZ:Vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Hp,fromXYZ:Vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}var xe=Ev();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var yr,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yr===void 0&&(yr=Yr("canvas")),yr.width=t.width,yr.height=t.height;let n=yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tv=0,ki=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=sn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(vd(n[a].image)):r.push(vd(n[a]))}else r=vd(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function vd(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?po.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(bt("Texture: Unable to serialize Texture."),{})}var lu=class extends ki{constructor(t=null){fi('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},wv=0,xd=new A,Oe=class s extends Ni{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=di,n=di,r=le,a=Bi,o=mi,l=xi,c=s.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=sn(),this.name="",this.source=new ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xd).x}get height(){return this.source.getSize(xd).y}get depth(){return this.source.getSize(xd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=gl;Oe.DEFAULT_ANISOTROPY=1;var cp=class cp{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,w=(g+1)/2,b=(u+h)/4,x=(d+v)/4,S=(p+m)/4;return _>M&&_>w?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=b/i,r=x/i):M>w?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=b/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cp.prototype.isVector4=!0;var pe=cp,Jr=class extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Oe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ki(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Jr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zs=class extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},cu=class extends De{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Zs(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Jn=class extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},uu=class extends De{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Jn(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},dh=class dh{constructor(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,m)}set(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Av,t,Rv)}lookAt(t,e,i){let n=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),cs.crossVectors(i,Vi),cs.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),cs.crossVectors(i,Vi)),cs.normalize(),dc.crossVectors(Vi,cs),n[0]=cs.x,n[4]=dc.x,n[8]=Vi.x,n[1]=cs.y,n[5]=dc.y,n[9]=Vi.y,n[2]=cs.z,n[6]=dc.z,n[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],M=i[11],w=i[15],b=n[0],x=n[4],S=n[8],P=n[12],R=n[1],L=n[5],O=n[9],U=n[13],z=n[2],k=n[6],$=n[10],V=n[14],j=n[3],X=n[7],it=n[11],B=n[15];return r[0]=a*b+o*R+l*z+c*j,r[4]=a*x+o*L+l*k+c*X,r[8]=a*S+o*O+l*$+c*it,r[12]=a*P+o*U+l*V+c*B,r[1]=u*b+d*R+h*z+f*j,r[5]=u*x+d*L+h*k+f*X,r[9]=u*S+d*O+h*$+f*it,r[13]=u*P+d*U+h*V+f*B,r[2]=p*b+v*R+m*z+g*j,r[6]=p*x+v*L+m*k+g*X,r[10]=p*S+v*O+m*$+g*it,r[14]=p*P+v*U+m*V+g*B,r[3]=y*b+_*R+M*z+w*j,r[7]=y*x+_*L+M*k+w*X,r[11]=y*S+_*O+M*$+w*it,r[15]=y*P+_*U+M*V+w*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*h,_=o*f-c*d,M=o*h-l*d,w=a*f-c*u,b=a*h-l*u,x=a*d-o*u;return e*(v*y-m*_+g*M)-i*(p*y-m*w+g*b)+n*(p*_-v*w+g*x)-r*(p*M-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-i*a,_=e*l-n*a,M=e*c-r*a,w=i*l-n*o,b=i*c-r*o,x=n*c-r*l,S=u*v-d*p,P=u*m-h*p,R=u*g-f*p,L=d*m-h*v,O=d*g-f*v,U=h*g-f*m,z=y*U-_*O+M*L+w*R-b*P+x*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*U-l*O+c*L)*k,t[1]=(n*O-i*U-r*L)*k,t[2]=(v*x-m*b+g*w)*k,t[3]=(h*b-d*x-f*w)*k,t[4]=(l*R-a*U-c*P)*k,t[5]=(e*U-n*R+r*P)*k,t[6]=(m*M-p*x-g*_)*k,t[7]=(u*x-h*M+f*_)*k,t[8]=(a*O-o*R+c*S)*k,t[9]=(i*R-e*O-r*S)*k,t[10]=(p*b-v*M+g*y)*k,t[11]=(d*M-u*b-f*y)*k,t[12]=(o*P-a*L-l*S)*k,t[13]=(e*L-i*P+n*S)*k,t[14]=(v*_-p*w-m*y)*k,t[15]=(u*w-d*_+h*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,m=a*d,g=o*d,y=l*c,_=l*u,M=l*d,w=i.x,b=i.y,x=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+M)*w,n[2]=(p-_)*w,n[3]=0,n[4]=(f-M)*b,n[5]=(1-(h+g))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(p+_)*x,n[9]=(m-y)*x,n[10]=(1-(h+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Mr.set(n[0],n[1],n[2]).length(),o=Mr.set(n[4],n[5],n[6]).length(),l=Mr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),an.copy(this);let c=1/a,u=1/o,d=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,e.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Di,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-n),h=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Di)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Di,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-n),h=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Di)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===gs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};dh.prototype.isMatrix4=!0;var Bt=dh,Mr=new A,an=new Bt,Av=new A(0,0,0),Rv=new A(1,1,1),cs=new A,dc=new A,Vi=new A,Gp=new Bt,kp=new Ge,Ui=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kp.setFromEuler(this),this.setFromQuaternion(kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cv=0,Wp=new A,Sr=new Ge,Vn=new Bt,fc=new A,Va=new A,Pv=new A,Iv=new Ge,qp=new A(1,0,0),Xp=new A(0,1,0),Yp=new A(0,0,1),Zp={type:"added"},Lv={type:"removed"},br={type:"childadded",child:null},_d={type:"childremoved",child:null},yd=!0,Md=!0,Re=class s extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Ui,i=new Ge,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ee}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=yd,this.matrixWorldAutoUpdate=Md,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(qp,t)}rotateY(t){return this.rotateOnAxis(Xp,t)}rotateZ(t){return this.rotateOnAxis(Yp,t)}translateOnAxis(t,e){return Wp.copy(t).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qp,t)}translateY(t){return this.translateOnAxis(Xp,t)}translateZ(t){return this.translateOnAxis(Yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fc.copy(t):fc.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Va,fc,this.up):Vn.lookAt(fc,Va,this.up),this.quaternion.setFromRotationMatrix(Vn),n&&(Vn.extractRotation(n.matrixWorld),Sr.setFromRotationMatrix(Vn),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),br.child=t,this.dispatchEvent(br),br.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lv),_d.child=t,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,Pv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,Iv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Ue(oe({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>oe({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Md=t}};Re.DEFAULT_UP=new A(0,1,0);var pi=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dv={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Sd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=$f(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Sd(a,r,t+1/3),this.g=Sd(a,r,t),this.b=Sd(a,r,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return xe.workingToColorSpace(Si.copy(this),t),Math.round(Qt(Si.r*255,0,255))*65536+Math.round(Qt(Si.g*255,0,255))*256+Math.round(Qt(Si.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Si.copy(this),e);let i=Si.r,n=Si.g,r=Si.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=qe){xe.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,n=Si.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(Ns),on.s===0&&(on.h=Ns.h),Ns.s===0&&(Ns.h=on.h);let i=io(on.h,Ns.h,e),n=io(on.s,Ns.s,e),r=io(on.l,Ns.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new pt;pt.NAMES=J0;var mo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},go=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new A,Gn=new A,bd=new A,kn=new A,Er=new A,Tr=new A,Jp=new A,Ed=new A,Td=new A,wd=new A,Ad=new pe,Rd=new pe,Cd=new pe,xs=class s{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),Gn.subVectors(i,e),bd.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Gn),l=ln.dot(bd),c=Gn.dot(Gn),u=Gn.dot(bd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ad.setScalar(0),Rd.setScalar(0),Cd.setScalar(0),Ad.fromBufferAttribute(t,e),Rd.fromBufferAttribute(t,i),Cd.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ad,r.x),a.addScaledVector(Rd,r.y),a.addScaledVector(Cd,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),Gn.subVectors(t,e),ln.cross(Gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),ln.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Er.subVectors(n,i),Tr.subVectors(r,i),Ed.subVectors(t,i);let l=Er.dot(Ed),c=Tr.dot(Ed);if(l<=0&&c<=0)return e.copy(i);Td.subVectors(t,n);let u=Er.dot(Td),d=Tr.dot(Td);if(u>=0&&d<=u)return e.copy(n);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Er,a);wd.subVectors(t,r);let f=Er.dot(wd),p=Tr.dot(wd);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Tr,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Jp.subVectors(r,n),o=(d-u)/(d-u+(f-p)),e.copy(n).addScaledVector(Jp,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(i).addScaledVector(Er,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pc.copy(i.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ga),mc.subVectors(this.max,Ga),wr.subVectors(t.a,Ga),Ar.subVectors(t.b,Ga),Rr.subVectors(t.c,Ga),!Pd(Nv,wr,Ar,Rr,mc)))return!1;us.subVectors(Ar,wr),hs.subVectors(Rr,Ar),Us.subVectors(wr,Rr);let e=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Us.z,Us.y,us.z,0,-us.x,hs.z,0,-hs.x,Us.z,0,-Us.x,-us.y,us.x,0,-hs.y,hs.x,0,-Us.y,Us.x,0];return Pd(e,wr,Ar,Rr,mc)?(gc.crossVectors(us,hs),e=[gc.x,gc.y,gc.z],Pd(e,wr,Ar,Rr,mc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new A,new A,new A,new A,new A,new A,new A,new A],cn=new A,pc=new ti,wr=new A,Ar=new A,Rr=new A,us=new A,hs=new A,Us=new A,Ga=new A,mc=new A,gc=new A,Fs=new A,Nv=[1,0,0,0,1,0,0,0,1];function Pd(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Fs.fromArray(s,r);let o=n.x*Math.abs(Fs.x)+n.y*Math.abs(Fs.y)+n.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Je=new A,vc=new tt,Uv=0,Wt=class extends Ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vc.fromBufferAttribute(this,e),vc.applyMatrix3(t),this.setXY(e,vc.x,vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.array)}},hu=class extends Wt{constructor(t,e,i){super(new Int8Array(t),e,i)}},du=class extends Wt{constructor(t,e,i){super(new Uint8Array(t),e,i)}},fu=class extends Wt{constructor(t,e,i){super(new Uint8ClampedArray(t),e,i)}},pu=class extends Wt{constructor(t,e,i){super(new Int16Array(t),e,i)}},Ks=class extends Wt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},mu=class extends Wt{constructor(t,e,i){super(new Int32Array(t),e,i)}},Qs=class extends Wt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},gu=class extends Wt{constructor(t,e,i){typeof Float16Array!="undefined"?super(new Float16Array(t),e,i):(fi("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,i)),this.isFloat16BufferAttribute=!0}},wt=class extends Wt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fv=new ti,ka=new A,Id=new A,$e=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fv.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ka,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Id)),this.expandByPoint(ka.copy(t.center).sub(Id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ov=0,$i=new Bt,Ld=new Re,Cr=new A,Gi=new ti,Wa=new ti,wn=new A,xc=new A,_c=new A,Ht=class s extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lv(t)?Qs:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,i){return $i.makeTranslation(t,e,i),this.applyMatrix4($i),this}scale(t,e,i){return $i.makeScale(t,e,i),this.applyMatrix4($i),this}lookAt(t){return Ld.lookAt(t),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,Gi.min),_c.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(xc.addVectors(Gi.min,Wa.min),_c.addVectors(Gi.max,Wa.max),Gi.expandByPoint(xc),Gi.expandByPoint(_c)):(Gi.expandByPoint(Wa.min),Gi.expandByPoint(Wa.max))}Gi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(t,c),wn.add(Cr)),n=Math.max(n,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new A,l[P]=new A;let u=new A,d=new A,h=new A,f=new tt,p=new tt,v=new tt,m=new A,g=new A;function y(P,R,L){c[P]=c[R]=c[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[P].add(m),o[R].add(m),o[L].add(m),l[P].add(g),l[R].add(g),l[L].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,R=_.length;P<R;++P){let L=_[P],O=L.start,U=L.count;for(let z=O,k=Math.min(t.count,O+U);z<k;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new A,w=new A,b=new A,x=new A;function S(P){b.fromBufferAttribute(n,P),x.copy(b);let R=o[P];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,R);let O=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let n=new A,r=new A,a=new A,o=new A,l=new A,c=new A,u=new A,d=new A;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Wt(h,u,d)}if(this.index===null)return bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_s=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $p(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=sn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wi=new A,$n=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Fh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix4(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyNormalMatrix(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.transformDirection(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.data.array)}},Dd=new A,Bv=new A,zv=new ee,Li=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Dd.subVectors(i,e).cross(Bv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Dd),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zv.getNormalMatrix(t),n=this.coplanarPoint(Dd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hv=0,Ke=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=dr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=rs,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends Ke{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pr,qa=new A,Ir=new A,Lr=new A,Dr=new tt,Xa=new tt,$0=new Bt,yc=new A,Ya=new A,Mc=new A,Kp=new tt,Nd=new tt,Qp=new tt,vo=class extends Re{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Ht;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _s(e,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new $n(i,3,0,!1)),Pr.setAttribute("uv",new $n(i,2,3,!1))}this.geometry=Pr,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),$0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Sc(yc.set(-.5,-.5,0),Lr,a,Ir,n,r),Sc(Ya.set(.5,-.5,0),Lr,a,Ir,n,r),Sc(Mc.set(.5,.5,0),Lr,a,Ir,n,r),Kp.set(0,0),Nd.set(1,0),Qp.set(1,1);let o=t.ray.intersectTriangle(yc,Ya,Mc,!1,qa);if(o===null&&(Sc(Ya.set(-.5,.5,0),Lr,a,Ir,n,r),Nd.set(0,1),o=t.ray.intersectTriangle(yc,Mc,Ya,!1,qa),o===null))return;let l=t.ray.origin.distanceTo(qa);l<t.near||l>t.far||e.push({distance:l,point:qa.clone(),uv:xs.getInterpolation(qa,yc,Ya,Mc,Kp,Nd,Qp,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Sc(s,t,e,i,n,r){Dr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Xa.x=r*Dr.x-n*Dr.y,Xa.y=n*Dr.x+r*Dr.y):Xa.copy(Dr),s.copy(t),s.x+=Xa.x,s.y+=Xa.y,s.applyMatrix4($0)}var bc=new A,jp=new A,xo=class extends Re{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){bc.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(bc);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){bc.setFromMatrixPosition(t.matrixWorld),jp.setFromMatrixPosition(this.matrixWorld);let i=bc.distanceTo(jp)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},qn=new A,Ud=new A,Ec=new A,Tc=new A,Kn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ud.copy(t).add(e).multiplyScalar(.5),Ec.copy(e).sub(t).normalize(),Tc.copy(this.origin).sub(Ud);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ec),o=Tc.dot(this.direction),l=-Tc.dot(Ec),c=Tc.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ud).addScaledVector(Ec,h),f}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),n=qn.dot(qn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,_=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),x,S,P,R,L,O,U,z,k,$,V,j;if(M>=w&&M>=b?(P=l,O=d,k=p,j=g,l>=0?(x=c,S=u,R=h,L=f,U=v,z=m,$=y,V=_):(x=u,S=c,R=f,L=h,U=m,z=v,$=_,V=y)):w>=b?(P=c,O=h,k=v,j=y,c>=0?(x=u,S=l,R=f,L=d,U=m,z=p,$=_,V=g):(x=l,S=u,R=d,L=f,U=p,z=m,$=g,V=_)):(P=u,O=f,k=m,j=_,u>=0?(x=l,S=c,R=d,L=h,U=p,z=v,$=g,V=y):(x=c,S=l,R=h,L=d,U=v,z=p,$=y,V=g)),P===0)return null;let X=x/P,it=S/P,B=1/P,I=R-X*O,Ft=L-it*O,Z=U-X*k,ht=z-it*k,Et=$-X*j,Vt=V-it*j,ct=Et*ht-Vt*Z,Dt=I*Vt-Ft*Et,Me=Z*Ft-ht*I;if(n){if(ct<0||Dt<0||Me<0)return null}else if((ct<0||Dt<0||Me<0)&&(ct>0||Dt>0||Me>0))return null;let Lt=ct+Dt+Me;if(Lt===0)return null;let re=B*(ct*O+Dt*k+Me*j);return(Lt>0?re<0:re>0)?null:this.at(re/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Ke{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tm=new Bt,Os=new Kn,wc=new $e,em=new A,Ac=new A,Rc=new A,Cc=new A,im=new A,nm=new A,sm=new A,Pc=new tt,Ic=new tt,Lc=new tt,Fd=new pe,Dc=new pe,rm=new A,Nc=new A,Zt=class extends Re{constructor(t=new Ht,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Dc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Fd.fromBufferAttribute(a[c],e),o?Dc.addScaledVector(Fd,d):Dc.addScaledVector(Fd.sub(i),d))}i.add(Dc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(wc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(wc,em)===null||Os.origin.distanceToSquared(em)>(t.far-t.near)**2))&&(tm.copy(r).invert(),Os.copy(t.ray).applyMatrix4(tm),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=_;M<w;M+=3){let b=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);n=Uc(this,g,t,i,c,u,d,b,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);n=Uc(this,a,t,i,c,u,d,y,_,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=_;M<w;M+=3){let b=M,x=M+1,S=M+2;n=Uc(this,g,t,i,c,u,d,b,x,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,_=m+1,M=m+2;n=Uc(this,a,t,i,c,u,d,y,_,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Vv(s,t,e,i,n,r,a,o){let l;if(t.side===ui?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ns,o),l===null)return null;Nc.copy(o),Nc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Nc);return c<e.near||c>e.far?null:{distance:c,point:Nc.clone(),object:s}}function Uc(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Ac),s.getVertexAttribute("position",l,Rc),s.getVertexAttribute("position",c,Cc);let u=Vv(s,t,e,i,Ac,Rc,Cc,rm);if(u){let d=new A;xs.getBarycoord(rm,Ac,Rc,Cc,d),n&&(s.getVertexAttribute("uv",o,Pc),s.getVertexAttribute("uv",l,Ic),s.getVertexAttribute("uv",c,Lc),u.uv=new tt().addScaledVector(Pc,d.x).addScaledVector(Ic,d.y).addScaledVector(Lc,d.z)),r&&(s.getVertexAttribute("uv1",o,Pc),s.getVertexAttribute("uv1",l,Ic),s.getVertexAttribute("uv1",c,Lc),u.uv1=new tt().addScaledVector(Pc,d.x).addScaledVector(Ic,d.y).addScaledVector(Lc,d.z)),a&&(s.getVertexAttribute("normal",o,im),s.getVertexAttribute("normal",l,nm),s.getVertexAttribute("normal",c,sm),u.normal=new A().addScaledVector(im,d.x).addScaledVector(nm,d.y).addScaledVector(sm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new A,materialIndex:0};xs.getNormal(Ac,Rc,Cc,h.normal),u.face=h,u.barycoord=d}return u}var Za=new pe,am=new pe,om=new pe,lm=new pe,Ja=new pe,Fc=new A,Od=new $e,cm=new Bt,Bd=new Kn,_o=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=au,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fc),this.boundingBox.expandByPoint(Fc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $e),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Fc),this.boundingSphere.expandByPoint(Fc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Od.copy(this.boundingSphere),Od.applyMatrix4(n),t.ray.intersectsSphere(Od)!==!1&&(cm.copy(n).invert(),Bd.copy(t.ray).applyMatrix4(cm),!(this.boundingBox!==null&&Bd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Ja.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Ja),i.x=Ja.x,i.y=Ja.y,i.z=Ja.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;am.fromBufferAttribute(n.attributes.skinIndex,t),om.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Za.copy(e),e.set(0,0,0,0)):(Za.set(e.x,e.y,e.z,1),e.set(0,0,0)),Za.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=om.getComponent(r);if(a!==0){let o=am.getComponent(r);lm.copy(Za).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(lm,a)}}return e.isVector4&&(e.w=Za.w),e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Oe{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ce,u=Ce,d,h){super(null,a,o,l,c,u,n,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},um=new Bt,Gv=new Bt,yo=class s{constructor(t=[],e=[]){this.uuid=sn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Bt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Gv;um.multiplyMatrices(o,e[r]),um.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ei(e,t,t,mi,ii);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(bt("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},gi=class extends Wt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Bt,hm=new Bt,Oc=[],dm=new ti,kv=new Bt,$a=new Zt,Ka=new $e,Mo=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,kv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),dm.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(dm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $e),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),Ka.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(i),t.ray.intersectsSphere(Ka)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Nr),hm.multiplyMatrices(i,Nr),$a.matrixWorld=hm,$a.raycast(t,Oc);for(let a=0,o=Oc.length;a<o;a++){let l=Oc[a];l.instanceId=r,l.object=this,e.push(l)}Oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(n*this.count),n,this.count,Ml,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new $e,Wv=new tt(.5,.5),Bc=new A,Pn=class{constructor(t=new Li,e=new Li,i=new Li,n=new Li,r=new Li,a=new Li){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],M=r[14],w=r[15];if(n[0].setComponents(c-a,f-u,g-p,w-y).normalize(),n[1].setComponents(c+a,f+u,g+p,w+y).normalize(),n[2].setComponents(c+o,f+d,g+v,w+_).normalize(),n[3].setComponents(c-o,f-d,g-v,w-_).normalize(),i)n[4].setComponents(l,h,m,M).normalize(),n[5].setComponents(c-l,f-h,g-m,w-M).normalize();else if(n[4].setComponents(c-l,f-h,g-m,w-M).normalize(),e===Di)n[5].setComponents(c+l,f+h,g+m,w+M).normalize();else if(e===gs)n[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Wv.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Bc.x=n.normal.x>0?t.max.x:t.min.x,Bc.y=n.normal.y>0?t.max.y:t.min.y,Bc.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fm=new Bt,Qr=class s{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];fm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Pn),i[n].setFromProjectionMatrix(fm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Pn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};function qv(s,t){return s-t}function Xv(s,t){return s.z-t.z}function Yv(s,t){return t.z-s.z}var jd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Ii=new Bt,Zv=new pt(1,1,1),Jv=new Pn,$v=new Qr,zc=new ti,An=new $e,zd=new A,pm=new A,mm=new A,Kv=new A,Hd=new jd,bi=new Zt,Hc=[];function Qv(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let a=0;a<i;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function Rn(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var So=class extends Zt{constructor(t,e,i=e*2,n){super(new Ht,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,i=e[t-1];return i===void 0&&(i=this._createIndirectTexture(),e[t-1]=i),i}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new ei(e,t,t,Sa,Ci)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new ei(e,t,t,mi,ii);this._matricesTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new ei(e,t,t,mi,ii);i.colorSpace=xe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(i*l),d=new Wt(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Wt(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Ii),this.getBoundingBoxAt(r,zc).applyMatrix4(Ii),t.union(zc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Ii),this.getBoundingSphereAt(r,An).applyMatrix4(Ii),t.union(An)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(n=Fp(this._availableInstanceIds),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Ii.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Zv.toArray(a.image.data,n*4),a.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?a.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Fp(this._availableGeometryIds),r[l]=n):(l=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(l,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(n&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let u in i.attributes){let d=e.getAttribute(u),h=i.getAttribute(u);Qv(d,h,l);let f=d.itemSize;for(let p=d.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<f;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(n){let u=o.indexStart,d=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=n?o.indexStart:o.vertexStart,o.count=n?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,Up(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Up(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=n[a],c=i[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,p=f.array,v=t-d;for(let m=u;m<u+h;m++)p[m]=p[m]+v;f.array.copyWithin(e,u,u+h),f.addUpdateRange(e,h),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let p=h[f],{array:v,itemSize:m}=p;v.copyWithin(t*m,u*m,(u+d)*m),p.addUpdateRange(t*m,d*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new ti,a=i.index,o=i.attributes.position;for(let l=n.start,c=n.start+n.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(zd.fromBufferAttribute(o,u))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new $e;this.getBoundingBoxAt(t,zc),zc.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let c=n.start,u=n.start+n.count;c<u;c++){let d=c;a&&(d=a.getX(d)),zd.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(zd))}r.radius=Math.sqrt(l),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(qv);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);Rn(this._multiDrawCounts,n),Rn(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Rn(this._mergedDrawCounts,a),Rn(this._mergedDrawStarts,o),Rn(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Rn(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),Rn(u.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Rn(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ht,this._initializeGeometry(r));let a=this.geometry;r.index&&Rn(r.index.array,a.index.array);for(let o in r.attributes)Rn(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),An.copy(this.boundingSphere),An.applyMatrix4(r),t.ray.intersectsSphere(An)!==!1){bi.material=this.material,bi.geometry.index=a.index,bi.geometry.attributes=a.attributes,bi.geometry.boundingBox===null&&(bi.geometry.boundingBox=new ti),bi.geometry.boundingSphere===null&&(bi.geometry.boundingSphere=new $e);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,u=n[c];bi.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,bi.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,bi.geometry.boundingBox),this.getBoundingSphereAt(c,bi.geometry.boundingSphere),bi.raycast(t,Hc);for(let d=0,h=Hc.length;d<h;d++){let f=Hc[d];f.object=this,f.batchId=o,e.push(f)}Hc.length=0}bi.material=null,bi.geometry.index=null,bi.geometry.attributes={},bi.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(i=>Ue(oe({},i),{boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(i=>oe({},i)),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,i,n="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=t.isArrayCamera?$v:Jv;m&&(t.isArrayCamera?y.setFromArrayCamera(t):(Ii.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Ii,t.coordinateSystem,t.reversedDepth)));let _=0,M=0;if(this.sortObjects){Ii.copy(this.matrixWorld).invert(),pm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Ii),mm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Ii);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let P=c[x].geometryIndex;this.getMatrixAt(x,Ii),this.getBoundingSphereAt(P,An).applyMatrix4(Ii);let R=!1;if(m&&(R=!y.intersectsSphere(An)),!R){let L=v[P],O=Kv.subVectors(An.center,pm).dot(mm);Hd.push(L.start,L.count,O,x)}}let w=Hd.list,b=this.customSort;b===null?w.sort(i.transparent?Yv:Xv):b.call(this,w,t);for(let x=0,S=w.length;x<S;x++){let P=w[x],R=P.start*o*l,L=P.count*l;n==="merged"?M>0&&h[M-1]===R&&f[M-1]===L?p[M-1]++:(h[M]=R,f[M]=L,p[M]=1,M++):(u[_]=R,d[_]=L),g[_]=P.index,_++}Hd.reset()}else for(let w=0,b=c.length;w<b;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,S=!1;if(m&&(this.getMatrixAt(w,Ii),this.getBoundingSphereAt(x,An).applyMatrix4(Ii),S=!y.intersectsSphere(An)),!S){let P=v[x],R=P.start*o*l,L=P.count*l;n==="merged"?M>0&&h[M-1]===R&&f[M-1]===L?p[M-1]++:(h[M]=R,f[M]=L,p[M]=1,M++):(u[_]=R,d[_]=L),g[_]=w,_++}}r.needsUpdate=!0,this._multiDrawCount=_,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,i,n,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,n,r)}onBeforeShadow(t,e,i,n,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(n,r,a)}},li=class extends Ke{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vu=new A,xu=new A,gm=new Bt,Qa=new Kn,Vc=new $e,Vd=new A,vm=new A,fn=class extends Re{constructor(t=new Ht,e=new li){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)vu.fromBufferAttribute(e,n-1),xu.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=vu.distanceTo(xu);t.setAttribute("lineDistance",new wt(i,1))}else bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(n),Vc.radius+=r,t.ray.intersectsSphere(Vc)===!1)return;gm.copy(n).invert(),Qa.copy(t.ray).applyMatrix4(gm);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),y=u.getX(v+1),_=Gc(this,t,Qa,l,g,y,v);_&&e.push(_)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=Gc(this,t,Qa,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=Gc(this,t,Qa,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Gc(this,t,Qa,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(vu.fromBufferAttribute(o,n),xu.fromBufferAttribute(o,r),e.distanceSqToSegment(vu,xu,Vd,vm)>i)return;Vd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Vd);if(!(c<t.near||c>t.far))return{distance:c,point:vm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var xm=new A,_m=new A,Ai=class extends fn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)xm.fromBufferAttribute(e,n),_m.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+xm.distanceTo(_m);t.setAttribute("lineDistance",new wt(i,1))}else bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends fn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends Ke{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ym=new Bt,tf=new Kn,kc=new $e,Wc=new A,js=class extends Re{constructor(t=new Ht,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(n),kc.radius+=r,t.ray.intersectsSphere(kc)===!1)return;ym.copy(n).invert(),tf.copy(t.ray).applyMatrix4(ym);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);Wc.fromBufferAttribute(d,m),Mm(Wc,m,l,n,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)Wc.fromBufferAttribute(d,p),Mm(Wc,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mm(s,t,e,i,n,r,a){let o=tf.distanceSqToPoint(s);if(o<e){let l=new A;tf.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends Oe{constructor(t,e,i,n,r=le,a=le,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},_u=class extends Eo{constructor(t,e,i,n,r,a,o,l){super({},t,e,i,n,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},yu=class extends Oe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ce,this.minFilter=Ce,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ki(Object.assign({},t.image)),this}},tr=class extends Oe{constructor(t=[],e,i,n,r,a,o,l,c,u,d,h){super(null,a,o,l,c,u,n,r,d,h),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Mu=class extends tr{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=di,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Su=class extends tr{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,nn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ys=class extends Oe{constructor(t=[],e=nn,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends Oe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bu=class extends Oe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=t?t.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},tn=class extends Oe{constructor(t,e,i=Ci,n,r,a,o=Ce,l=Ce,c,u=dn,d=1){if(u!==dn&&u!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends tn{constructor(t,e=Ci,i=nn,n,r,a=Ce,o=Ce,l,c=dn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class s extends Ht{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function p(v,m,g,y,_,M,w,b,x,S,P){let R=M/x,L=w/S,O=M/2,U=w/2,z=b/2,k=x+1,$=S+1,V=0,j=0,X=new A;for(let it=0;it<$;it++){let B=it*L-U;for(let I=0;I<k;I++){let Ft=I*R-O;X[v]=Ft*y,X[m]=B*_,X[g]=z,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=b>0?1:-1,u.push(X.x,X.y,X.z),d.push(I/x),d.push(1-it/S),V+=1}}for(let it=0;it<S;it++)for(let B=0;B<x;B++){let I=h+B+k*it,Ft=h+B+k*(it+1),Z=h+(B+1)+k*(it+1),ht=h+(B+1)+k*it;l.push(I,Ft,ht),l.push(Ft,Z,ht),j+=6}o.addGroup(f,j,P),f+=j,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pn=class s extends Ht{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=i*2+r,v=n+1,m=new A,g=new A;for(let y=0;y<=p;y++){let _=0,M=0,w=0,b=0;if(y<=i){let P=y/i,R=P*Math.PI/2;M=-u-t*Math.cos(R),w=t*Math.sin(R),b=-t*Math.cos(R),_=P*d}else if(y<=i+r){let P=(y-i)/r;M=-u+P*e,w=t,b=0,_=d+P*h}else{let P=(y-i-r)/i,R=P*Math.PI/2;M=u+t*Math.sin(R),w=t*Math.cos(R),b=t*Math.sin(R),_=d+h+P*d}let x=Math.max(0,Math.min(1,_/f)),S=0;y===0?S=-.5/n:y===p&&(S=.5/n);for(let P=0;P<=n;P++){let R=P/n,L=R*Math.PI*2,O=Math.sin(L),U=Math.cos(L);g.x=-w*U,g.y=M,g.z=w*O,o.push(g.x,g.y,g.z),m.set(-w*U,b,w*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+S,x)}if(y>0){let P=(y-1)*v;for(let R=0;R<n;R++){let L=P+R,O=P+R+1,U=y*v+R,z=y*v+R+1;a.push(L,O,U),a.push(O,z,U)}}}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},To=class s extends Ht{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new A,u=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class s extends Ht{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=i/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function y(){let M=new A,w=new A,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,L=R*(e-t)+t;for(let O=0;O<=n;O++){let U=O/n,z=U*l+o,k=Math.sin(z),$=Math.cos(z);w.x=L*k,w.y=-R*i+m,w.z=L*$,d.push(w.x,w.y,w.z),M.set(k,x,$).normalize(),h.push(M.x,M.y,M.z),f.push(U,1-R),P.push(p++)}v.push(P)}for(let S=0;S<n;S++)for(let P=0;P<r;P++){let R=v[P][S],L=v[P+1][S],O=v[P+1][S+1],U=v[P][S+1];(t>0||P!==0)&&(u.push(R,L,U),b+=3),(e>0||P!==r-1)&&(u.push(L,O,U),b+=3)}c.addGroup(g,b,0),g+=b}function _(M){let w=p,b=new tt,x=new A,S=0,P=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let O=0;O<=n;O++){let z=O/n*l+o,k=Math.cos(z),$=Math.sin(z);x.x=P*$,x.y=m*R,x.z=P*k,d.push(x.x,x.y,x.z),h.push(0,R,0),b.x=k*.5+.5,b.y=$*.5*R+.5,f.push(b.x,b.y),p++}for(let O=0;O<n;O++){let U=w+O,z=L+O;M===!0?u.push(z,z+1,U):u.push(z+1,z,U),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class s extends mn{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jn=class s extends Ht{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new A,M=new A,w=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],M),f(e[b+2],w),l(_,M,w,y)}function l(y,_,M,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=y.clone().lerp(M,S/b),R=_.clone().lerp(M,S/b),L=b-S;for(let O=0;O<=L;O++)O===0&&S===b?x[S][O]=P:x[S][O]=P.clone().lerp(R,O/L)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let R=Math.floor(P/2);P%2===0?(h(x[S][R+1]),h(x[S+1][R]),h(x[S][R])):(h(x[S][R+1]),h(x[S+1][R+1]),h(x[S+1][R]))}}function c(y){let _=new A;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function u(){let y=new A;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(M,1-w)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],w=a[y+4],b=Math.max(_,M,w),x=Math.min(_,M,w);b>.9&&x<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let y=new A,_=new A,M=new A,w=new A,b=new tt,x=new tt,S=new tt;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(y).add(_).add(M).divideScalar(3);let L=m(w);v(b,R+0,y,L),v(x,R+2,_,L),v(S,R+4,M,L)}}function v(y,_,M,w){w<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},wo=class s extends jn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qc=new A,Xc=new A,Gd=new A,Yc=new xs,Ao=class extends Ht{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(qs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Yc;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Yc.getNormal(Gd),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,M=d[y],w=d[_],b=Yc[u[y]],x=Yc[u[_]],S=`${M}_${w}`,P=`${w}_${M}`,R=h.get(P);R?(Gd.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),h.set(P,null)):h.has(S)||h.set(S,{index0:c[y],index1:c[_],normal:Gd.clone()})}}for(let p of h.values())if(p){let{index0:v,index1:m}=p;qc.fromBufferAttribute(o,v),Xc.fromBufferAttribute(o,m),f.push(qc.x,qc.y,qc.z),f.push(Xc.x,Xc.y,Xc.z)}this.setAttribute("position",new wt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let u=i[n],h=i[n+1]-u,f=(a-u)/h;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new tt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],r=[],a=[],o=new A,l=new Bt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),d=Math.abs(n[0].y),h=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Oi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends er{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tp(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,n(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Sm=new A,bm=new A,kd=new tp,Wd=new tp,qd=new tp,Co=class extends Oi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%r]:(bm.subVectors(n[0],n[1]).add(n[0]),c=bm);let d=n[o%r],h=n[(o+1)%r];if(this.closed||o+2<r?u=n[(o+2)%r]:(Sm.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=Sm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),kd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,m),Wd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,m),qd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Wd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),qd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(kd.calc(l),Wd.calc(l),qd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Em(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function jv(s,t){let e=1-s;return e*e*t}function tx(s,t){return 2*(1-s)*s*t}function ex(s,t){return s*s*t}function no(s,t,e,i){return jv(s,t)+tx(s,e)+ex(s,i)}function ix(s,t){let e=1-s;return e*e*e*t}function nx(s,t){let e=1-s;return 3*e*e*s*t}function sx(s,t){return 3*(1-s)*s*s*t}function rx(s,t){return s*s*s*t}function so(s,t,e,i,n){return ix(s,t)+nx(s,e)+sx(s,i)+rx(s,n)}var ia=class extends Oi{constructor(t=new tt,e=new tt,i=new tt,n=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(so(t,n.x,r.x,a.x,o.x),so(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Oi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(so(t,n.x,r.x,a.x,o.x),so(t,n.y,r.y,a.y,o.y),so(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends Oi{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Oi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Oi{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(no(t,n.x,r.x,a.x),no(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Oi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(no(t,n.x,r.x,a.x),no(t,n.y,r.y,a.y),no(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Em(o,l.x,c.x,u.x,d.x),Em(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new tt().fromArray(n))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Co,CubicBezierCurve:ia,CubicBezierCurve3:Po,EllipseCurve:er,LineCurve:na,LineCurve3:Io,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),Lo=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Eu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ss=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new na(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new sa(this.currentPoint.clone(),new tt(t,e),new tt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new ia(this.currentPoint.clone(),new tt(t,e),new tt(i,n),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new er(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends Ss{constructor(t){super(t),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ss().fromJSON(n))}return this}};function ax(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=K0(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=hx(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let h=e;h<n;h+=e){let f=s[h],p=s[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Do(r,a,e,o,l,c,0),a}function K0(s,t,e,i,n){let r;if(n===Sx(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Tm(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Tm(a/i|0,s[a],s[a+1],r);return r&&oa(r,r.next)&&(Uo(r),r=r.next),r}function ir(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(oa(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(s,t,e,i,n,r,a){if(!s)return;!a&&r&&gx(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?lx(s,i,n,r):ox(s)){t.push(l.i,s.i,c.i),Uo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=cx(ir(s),t),Do(s,t,e,i,n,r,2)):a===2&&ux(s,t,e,i,n,r):Do(ir(s),t,e,i,n,r,1);break}}}function ox(s){let t=s.prev,e=s,i=s.next;if(Ve(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(n,r,a),d=Math.min(o,l,c),h=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ja(n,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lx(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ve(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,u=n.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),v=Math.max(o,l,c),m=Math.max(u,d,h),g=ef(f,p,t,e,i),y=ef(v,m,t,e,i),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=g&&M&&M.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&ja(o,u,l,d,c,h,_.x,_.y)&&Ve(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&ja(o,u,l,d,c,h,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&ja(o,u,l,d,c,h,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&ja(o,u,l,d,c,h,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cx(s,t){let e=s;do{let i=e.prev,n=e.next.next;!oa(i,n)&&j0(i,e,e.next,n)&&No(i,n)&&No(n,i)&&(t.push(i.i,e.i,n.i),Uo(e),Uo(e.next),e=s=n),e=e.next}while(e!==s);return ir(e)}function ux(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_x(a,o)){let l=tg(a,o);a=ir(a,a.next),l=ir(l,l.next),Do(a,t,e,i,n,r,0),Do(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function hx(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=K0(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(xx(c))}n.sort(dx);for(let r=0;r<n.length;r++)e=fx(n[r],e);return e}function dx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function fx(s,t){let e=px(s,t);if(!e)return t;let i=tg(e,s);return ir(i,i.next),ir(e,e.next)}function px(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(oa(s,e))return e;do{if(oa(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Q0(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);No(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&mx(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function mx(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function gx(s,t,e,i){let n=s;do n.z===0&&(n.z=ef(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,vx(n)}function vx(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function ef(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Q0(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ja(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Q0(s,t,e,i,n,r,a,o)}function _x(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yx(s,t)&&(No(s,t)&&No(t,s)&&Mx(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||oa(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function oa(s,t){return s.x===t.x&&s.y===t.y}function j0(s,t,e,i){let n=Jc(Ve(s,t,e)),r=Jc(Ve(s,t,i)),a=Jc(Ve(e,i,s)),o=Jc(Ve(e,i,t));return!!(n!==r&&a!==o||n===0&&Zc(s,e,t)||r===0&&Zc(s,i,t)||a===0&&Zc(e,s,i)||o===0&&Zc(e,t,i))}function Zc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Jc(s){return s>0?1:s<0?-1:0}function yx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function No(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function Mx(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function tg(s,t){let e=nf(s.i,s.x,s.y),i=nf(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tm(s,t,e,i){let n=nf(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nf(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sx(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var sf=class{static triangulate(t,e,i=2){return ax(t,e,i)}},Ki=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];wm(t),Am(i,t);let a=t.length;e.forEach(wm);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Am(i,e[l]);let o=sf.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Am(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Fo=class s extends Ht{constructor(t=new bs([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new wt(n,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:bx,_,M=!1,w,b,x,S;if(g){_=g.getSpacedPoints(u),M=!0,h=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,nt),b=new A,x=new A,S=new A}h||(m=0,f=0,p=0,v=0);let P=o.extractPoints(c),R=P.shape,L=P.holes;!Ki.isClockWise(R)&&(R=R.reverse());for(let nt=0,mt=L.length;nt<mt;nt++){let dt=L[nt];Ki.isClockWise(dt)&&(L[nt]=dt.reverse())}function U(nt){let dt=10000000000000001e-36,Ct=nt[0];for(let xt=1;xt<=nt.length;xt++){let Xt=xt%nt.length,kt=nt[Xt],Kt=kt.x-Ct.x,ge=kt.y-Ct.y,he=Kt*Kt+ge*ge,F=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Be=dt*F*F;if(he<=Be){nt.splice(Xt,1),xt--;continue}Ct=kt}}U(R),L.forEach(U);let z=L.length,k=R;for(let nt=0;nt<z;nt++){let mt=L[nt];R=R.concat(mt)}function $(nt,mt,dt){return mt||zt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,dt)}let V=R.length;function j(nt,mt,dt){let Ct,xt,Xt,kt=nt.x-mt.x,Kt=nt.y-mt.y,ge=dt.x-nt.x,he=dt.y-nt.y,F=kt*kt+Kt*Kt,Be=kt*he-Kt*ge;if(Math.abs(Be)>Number.EPSILON){let ue=Math.sqrt(F),we=Math.sqrt(ge*ge+he*he),ut=mt.x-Kt/ue,Ie=mt.y+kt/ue,Jt=dt.x-he/we,jt=dt.y+ge/we,C=((Jt-ut)*he-(jt-Ie)*ge)/(kt*he-Kt*ge);Ct=ut+kt*C-nt.x,xt=Ie+Kt*C-nt.y;let E=Ct*Ct+xt*xt;if(E<=2)return new tt(Ct,xt);Xt=Math.sqrt(E/2)}else{let ue=!1;kt>Number.EPSILON?ge>Number.EPSILON&&(ue=!0):kt<-Number.EPSILON?ge<-Number.EPSILON&&(ue=!0):Math.sign(Kt)===Math.sign(he)&&(ue=!0),ue?(Ct=-Kt,xt=kt,Xt=Math.sqrt(F)):(Ct=kt,xt=Kt,Xt=Math.sqrt(F/2))}return new tt(Ct/Xt,xt/Xt)}let X=[];for(let nt=0,mt=k.length,dt=mt-1,Ct=nt+1;nt<mt;nt++,dt++,Ct++)dt===mt&&(dt=0),Ct===mt&&(Ct=0),X[nt]=j(k[nt],k[dt],k[Ct]);let it=[],B,I=X.concat();for(let nt=0,mt=z;nt<mt;nt++){let dt=L[nt];B=[];for(let Ct=0,xt=dt.length,Xt=xt-1,kt=Ct+1;Ct<xt;Ct++,Xt++,kt++)Xt===xt&&(Xt=0),kt===xt&&(kt=0),B[Ct]=j(dt[Ct],dt[Xt],dt[kt]);it.push(B),I=I.concat(B)}let Ft;if(m===0)Ft=Ki.triangulateShape(k,L);else{let nt=[],mt=[];for(let dt=0;dt<m;dt++){let Ct=dt/m,xt=f*Math.cos(Ct*Math.PI/2),Xt=p*Math.sin(Ct*Math.PI/2)+v;for(let kt=0,Kt=k.length;kt<Kt;kt++){let ge=$(k[kt],X[kt],Xt);Dt(ge.x,ge.y,-xt),Ct===0&&nt.push(ge)}for(let kt=0,Kt=z;kt<Kt;kt++){let ge=L[kt];B=it[kt];let he=[];for(let F=0,Be=ge.length;F<Be;F++){let ue=$(ge[F],B[F],Xt);Dt(ue.x,ue.y,-xt),Ct===0&&he.push(ue)}Ct===0&&mt.push(he)}}Ft=Ki.triangulateShape(nt,mt)}let Z=Ft.length,ht=p+v;for(let nt=0;nt<V;nt++){let mt=h?$(R[nt],I[nt],ht):R[nt];M?(x.copy(w.normals[0]).multiplyScalar(mt.x),b.copy(w.binormals[0]).multiplyScalar(mt.y),S.copy(_[0]).add(x).add(b),Dt(S.x,S.y,S.z)):Dt(mt.x,mt.y,0)}for(let nt=1;nt<=u;nt++)for(let mt=0;mt<V;mt++){let dt=h?$(R[mt],I[mt],ht):R[mt];M?(x.copy(w.normals[nt]).multiplyScalar(dt.x),b.copy(w.binormals[nt]).multiplyScalar(dt.y),S.copy(_[nt]).add(x).add(b),Dt(S.x,S.y,S.z)):Dt(dt.x,dt.y,d/u*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,dt=f*Math.cos(mt*Math.PI/2),Ct=p*Math.sin(mt*Math.PI/2)+v;for(let xt=0,Xt=k.length;xt<Xt;xt++){let kt=$(k[xt],X[xt],Ct);Dt(kt.x,kt.y,d+dt)}for(let xt=0,Xt=L.length;xt<Xt;xt++){let kt=L[xt];B=it[xt];for(let Kt=0,ge=kt.length;Kt<ge;Kt++){let he=$(kt[Kt],B[Kt],Ct);M?Dt(he.x,he.y+_[u-1].y,_[u-1].x+dt):Dt(he.x,he.y,d+dt)}}}Et(),Vt();function Et(){let nt=n.length/3;if(h){let mt=0,dt=V*mt;for(let Ct=0;Ct<Z;Ct++){let xt=Ft[Ct];Me(xt[2]+dt,xt[1]+dt,xt[0]+dt)}mt=u+m*2,dt=V*mt;for(let Ct=0;Ct<Z;Ct++){let xt=Ft[Ct];Me(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let mt=0;mt<Z;mt++){let dt=Ft[mt];Me(dt[2],dt[1],dt[0])}for(let mt=0;mt<Z;mt++){let dt=Ft[mt];Me(dt[0]+V*u,dt[1]+V*u,dt[2]+V*u)}}i.addGroup(nt,n.length/3-nt,0)}function Vt(){let nt=n.length/3,mt=0;ct(k,mt),mt+=k.length;for(let dt=0,Ct=L.length;dt<Ct;dt++){let xt=L[dt];ct(xt,mt),mt+=xt.length}i.addGroup(nt,n.length/3-nt,1)}function ct(nt,mt){let dt=nt.length;for(;--dt>=0;){let Ct=dt,xt=dt-1;xt<0&&(xt=nt.length-1);for(let Xt=0,kt=u+m*2;Xt<kt;Xt++){let Kt=V*Xt,ge=V*(Xt+1),he=mt+Ct+Kt,F=mt+xt+Kt,Be=mt+xt+ge,ue=mt+Ct+ge;Lt(he,F,Be,ue)}}}function Dt(nt,mt,dt){l.push(nt),l.push(mt),l.push(dt)}function Me(nt,mt,dt){re(nt),re(mt),re(dt);let Ct=n.length/3,xt=y.generateTopUV(i,n,Ct-3,Ct-2,Ct-1);me(xt[0]),me(xt[1]),me(xt[2])}function Lt(nt,mt,dt,Ct){re(nt),re(mt),re(Ct),re(mt),re(dt),re(Ct);let xt=n.length/3,Xt=y.generateSideWallUV(i,n,xt-6,xt-3,xt-2,xt-1);me(Xt[0]),me(Xt[1]),me(Xt[3]),me(Xt[1]),me(Xt[2]),me(Xt[3])}function re(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function me(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ex(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Eu[n.type]().fromJSON(n)),new s(i,t.options)}},bx={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],u=t[n*3+1];return[new tt(r,a),new tt(o,l),new tt(c,u)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(h,1-p),new tt(v,1-g)]:[new tt(o,1-l),new tt(u,1-d),new tt(f,1-p),new tt(m,1-g)]}};function Ex(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oo=class s extends jn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Bo=class s extends Ht{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Qt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new A,h=new tt,f=new A,p=new A,v=new A,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=e;y++){let _=i+y*u*n,M=Math.sin(_),w=Math.cos(_);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*w,a.push(d.x,d.y,d.z),h.x=y/e,h.y=b/(t.length-1),o.push(h.x,h.y);let x=l[3*b+0]*M,S=l[3*b+1],P=l[3*b+0]*w;c.push(x,S,P)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,w=M,b=M+t.length,x=M+t.length+1,S=M+1;r.push(w,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},la=class s extends jn{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ci=class s extends Ht{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*h-a;for(let _=0;_<c;_++){let M=_*d-r;p.push(M,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,M=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;f.push(_,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},nr=class s extends Ht{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/n,f=new A,p=new tt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let y=g+m,_=y,M=y+i+1,w=y+i+2,b=y+1;o.push(_,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zo=class s extends Ht{constructor(t=new bs([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new wt(n,3)),this.setAttribute("normal",new wt(r,3)),this.setAttribute("uv",new wt(a,2));function c(u){let d=n.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;Ki.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Ki.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=Ki.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],_=y[0]+d,M=y[1]+d,w=y[2]+d;i.push(_,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tx(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function Tx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var In=class s extends Ht{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new A,h=new A,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],_=g/i,M=a+_*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=n+P*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(P+x,1-_),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=u[g][y+1],M=u[g][y],w=u[g+1][y],b=u[g+1][y+1];(g!==0||a>0)&&f.push(_,M,b),(g!==i-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ho=class s extends jn{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vo=class s extends Ht{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],d=[],h=new A,f=new A,p=new A;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/n),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,_=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(g,y,M),l.push(y,_,M)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Go=class s extends Ht{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],u=[],d=new A,h=new A,f=new A,p=new A,v=new A,m=new A,g=new A;for(let _=0;_<=i;++_){let M=_/i*r*Math.PI*2;y(M,r,a,t,f),y(M+.01,r,a,t,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=n;++w){let b=w/n*Math.PI*2,x=-e*Math.cos(b),S=e*Math.sin(b);d.x=f.x+(x*g.x+S*v.x),d.y=f.y+(x*g.y+S*v.y),d.z=f.z+(x*g.z+S*v.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(_/i),u.push(w/n)}}for(let _=1;_<=i;_++)for(let M=1;M<=n;M++){let w=(n+1)*(_-1)+(M-1),b=(n+1)*_+(M-1),x=(n+1)*_+M,S=(n+1)*(_-1)+M;o.push(w,b,S),o.push(b,x,S)}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2));function y(_,M,w,b,x){let S=Math.cos(_),P=Math.sin(_),R=w/M*_,L=Math.cos(R);x.x=b*(2+L)*.5*S,x.y=b*(2+L)*P*.5,x.z=b*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ko=class s extends Ht{constructor(t=new ra(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new tt,u=new A,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),g()}function m(_){u=t.getPointAt(_/e,u);let M=a.normals[_],w=a.binormals[_];for(let b=0;b<=n;b++){let x=b/n*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*M.x+S*w.x,l.y=P*M.y+S*w.y,l.z=P*M.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=n;M++){let w=(n+1)*(_-1)+(M-1),b=(n+1)*_+(M-1),x=(n+1)*_+M,S=(n+1)*(_-1)+M;p.push(w,b,S),p.push(b,x,S)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=n;M++)c.x=_/e,c.y=M/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Eu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Wo=class extends Ht{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new A,r=new A;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,v=Math.min(o.count,h+f);p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);n.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),Rm(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),Rm(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Rm(s,t,e){let i=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(i)===!0||e.has(n)===!0?!1:(e.add(i),e.add(n),!0)}var Cm=Object.freeze({__proto__:null,BoxGeometry:qi,CapsuleGeometry:pn,CircleGeometry:To,ConeGeometry:Ms,CylinderGeometry:mn,DodecahedronGeometry:wo,EdgesGeometry:Ao,ExtrudeGeometry:Fo,IcosahedronGeometry:Oo,LatheGeometry:Bo,OctahedronGeometry:la,PlaneGeometry:ci,PolyhedronGeometry:jn,RingGeometry:nr,ShapeGeometry:zo,SphereGeometry:In,TetrahedronGeometry:Ho,TorusGeometry:Vo,TorusKnotGeometry:Go,TubeGeometry:ko,WireframeGeometry:Wo}),qo=class extends Ke{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function gr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Pm(n))n.isRenderTargetTexture?(bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Pm(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ei(s){let t={};for(let e=0;e<s.length;e++){let i=gr(s[e]);for(let n in i)t[n]=i[n]}return t}function Pm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ep(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ip={clone:gr,merge:Ei},Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends Ke{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=wx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Es=class extends Ke{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sr=class extends Es{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xo=class extends Ke{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends Ke{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zo=class extends Ke{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Jo=class extends Ke{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ts=class extends Ke{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Ke{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$o=class extends Ke{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new pt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fn,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends li{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function un(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Vr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function eg(s){function t(n,r){return s[n]-s[r]}let e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function rf(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)n[a++]=s[o+l]}return n}function ig(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}function Cx(s,t,e,i,n=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*n;if(!(p<e||p>=i)){d.push(c.times[f]);for(let v=0;v<u;++v)h.push(c.values[f*u+v])}}d.length!==0&&(c.times=un(d,c.times.constructor),c.values=un(h,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Px(s,t=0,e=s,i=30){i<=0&&(i=30);let n=e.tracks.length,r=t/i;for(let a=0;a<n;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=u,y=d-u;v=o.values.slice(g,y)}else if(r>=o.times[p]){let g=p*d+u,y=g+d-u;v=o.values.slice(g,y)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new Ge().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let y=0;y<f;y+=4){let _=g*f+y;Ge.multiplyQuaternionsFlat(c.values,_,v,0,c.values,_)}else{let y=g*f+h,_=f-h*2;for(let M=0;M<_;++M)c.values[y+M]-=v[M]}}return s.blendMode=Ph,s}var Tu=class{static convertArray(t,e){return un(t,e)}static isTypedArray(t){return k0(t)}static hasTangents(t){return Vr(t)}static getKeyframeOrder(t){return eg(t)}static sortedArray(t,e,i){return rf(t,e,i)}static flattenJSON(t,e,i,n){ig(t,e,i,n)}static subclip(t,e,i,n,r=30){return Cx(t,e,i,n,r)}static makeClipAdditive(t,e=0,i=t,n=30){return Px(t,e,i,n)}},ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ms:r=t,o=2*e-i;break;case qr:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ms:a=t,l=2*i-e;break;case qr:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+y*a[c+w]+_*a[l+w]+M*a[d+w];return r}},ha=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(n-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},jo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends ts{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*h+p*2,y=d[g],_=d[g+1],M=t*h+p*2,w=u[M],b=u[M+1],x=Lx(i,e,y,w,n);r[p]=ng(x,v,_,b,m)}return r}};function ng(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ix(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Lx(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=ng(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ix(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=un(e,this.TimeBufferType),this.values=un(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:un(t.times,Array),values:un(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Vr(t.settings)&&(i.settings={inTangents:un(t.settings.inTangents,Array),outTangents:un(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Vr(this.settings)&&(Im(this.settings.inTangents,t),Im(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Vr(this.settings)&&(Lm(this.settings.inTangents,t),Lm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&k0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Vr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Im(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Lm(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=fo;var Ln=class extends Ri{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Wr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};da.prototype.ValueTypeName="color";var rr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};rr.prototype.ValueTypeName="number";var el=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},ar=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Wr;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};fa.prototype.ValueTypeName="vector";var ws=class{constructor(t="",e=-1,i=[],n=tc){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Nx(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(Ri.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=eg(l);l=rf(l,1,u),c=rf(c,1,u),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new rr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=n[d];h||(n[d]=h=[]),h.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,n=t.length;i!==n;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Dx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return fa;case"color":return da;case"quaternion":return ar;case"bool":case"boolean":return Ln;case"string":return Dn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Dx(s.type);if(s.times===void 0){let i=[],n=[];ig(s.keys,i,n,"value"),s.times=i,s.values=n}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Vr(s.settings)&&(e.settings={inTangents:un(s.settings.inTangents,Float32Array),outTangents:un(s.settings.outTangents,Float32Array)}),e}var hn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Dm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Dm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Dm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}var pa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new pa,vi=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xn={},af=class extends Error{constructor(t,e){super(t),this.response=e}},en=class extends vi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=hn.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Xn[t]!==void 0){Xn[t].push({onLoad:e,onProgress:i,onError:n});return}Xn[t]=[],Xn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=Xn[t],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,v=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:_,value:M})=>{if(_)g.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let b=0,x=u.length;b<x;b++){let S=u[b];S.onProgress&&S.onProgress(w)}g.enqueue(M),y()}},_=>{g.error(_)})}}});return new Response(m)}else throw new af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{hn.add(`file:${t}`,c);let u=Xn[t];delete Xn[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Xn[t];if(u===void 0)throw this.manager.itemError(t),c;delete Xn[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wu=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new en(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):zt(l),r.manager.itemError(t)}},i,n)}parse(t){let e=[];for(let i=0;i<t.length;i++){let n=ws.parse(t[i]);e.push(n)}return e}},Au=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=[],o=new tr,l=new en(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(d){l.load(t[d],function(h){let f=r.parse(h,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=le),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},i,n)}if(Array.isArray(t))for(let d=0,h=t.length;d<h;++d)u(d);else l.load(t,function(d){let h=r.parse(d,!0);if(h.isCubemap){let f=h.mipmaps.length/h.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let v=0;v<h.mipmapCount;v++)a[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+v]),a[p].format=h.format,a[p].width=h.width,a[p].height=h.height}o.image=a}else o.image.width=h.width,o.image.height=h.height,o.mipmaps=h.mipmaps;h.mipmapCount===1&&(o.minFilter=le),o.format=h.format,o.needsUpdate=!0,e&&e(o)},i,n);return o}},Ur=new WeakMap,As=class extends vi{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=hn.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ur.get(a);d===void 0&&(d=[],Ur.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=Yr("img");function l(){u(),e&&e(this);let d=Ur.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ur.delete(this),r.manager.itemEnd(t)}function c(d){u(),n&&n(d),hn.remove(`image:${t}`);let h=Ur.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hn.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Ru=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=new ys;r.colorSpace=qe;let a=new As(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,n)}for(let c=0;c<t.length;++c)l(c);return r}},Cu=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new ei,o=new en(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(u){n!==void 0?n(u):zt(u);return}r._applyTexData(a,c),e&&e(a,c)},i,n),a}createDataTexture(t){let e=new ei;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:di,t.wrapT=e.wrapT!==void 0?e.wrapT:di,t.magFilter=e.magFilter!==void 0?e.magFilter:le,t.minFilter=e.minFilter!==void 0?e.minFilter:le,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Bi),e.mipmapCount===1&&(t.minFilter=le),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Pu=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=new Oe,a=new As(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},gn=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends gn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xd=new Bt,Nm=new A,Um=new A,lr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nm),Um.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Um),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$c=new A,Kc=new Ge,Cn=new A,vn=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($c,Kc,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Kc,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose($c,Kc,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Kc,Cn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ds=new A,Fm=new tt,Om=new tt,He=class extends vn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Fm,Om),e.subVectors(Om,Fm)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},of=class extends lr{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Ys*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},il=class extends gn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},lf=class extends lr{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0}},nl=class extends gn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},es=class extends vn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cf=class extends lr{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends gn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new cf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},sl=class extends gn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},rl=class extends gn{constructor(t,e,i=10,n=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ma=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new A)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*n),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*i),e.addScaledVector(a[4],1.092548*(i*n)),e.addScaledVector(a[5],1.092548*(n*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(i*r)),e.addScaledVector(a[8],.546274*(i*i-n*n)),e}getIrradianceAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*n),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*i),e.addScaledVector(a[4],2*.429043*i*n),e.addScaledVector(a[5],2*.429043*n*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*i*r),e.addScaledVector(a[8],.429043*(i*i-n*n)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(t.coefficients[i],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let i=0;i<9;i++)this.coefficients[i].lerp(t.coefficients[i],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].fromArray(t,e+n*3);return this}toArray(t=[],e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].toArray(t,e+n*3);return t}static getBasisAt(t,e){let i=t.x,n=t.y,r=t.z;e[0]=.282095,e[1]=.488603*n,e[2]=.488603*r,e[3]=.488603*i,e[4]=1.092548*i*n,e[5]=1.092548*n*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*i*r,e[8]=.546274*(i*i-n*n)}},al=class extends gn{constructor(t=new ma,e=1){super(void 0,e),fi('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Bm={},ol=class s extends vi{constructor(t){super(t),this.textures={}}load(t,e,i,n){let r=this,a=new en(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):zt(l),r.manager.itemError(t)}},i,n)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let i=oe({ShadowMaterial:qo,SpriteMaterial:$r,RawShaderMaterial:ca,ShaderMaterial:ce,PointsMaterial:jr,MeshPhysicalMaterial:sr,MeshStandardMaterial:Es,MeshPhongMaterial:Xo,MeshToonMaterial:Yo,MeshNormalMaterial:Zo,MeshLambertMaterial:Jo,MeshDepthMaterial:Ts,MeshDistanceMaterial:ua,MeshBasicMaterial:ji,MeshMatcapMaterial:$o,LineDashedMaterial:Ko,LineBasicMaterial:li,Material:Ke},Bm)[t],n;return i===void 0?(fi(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),n=new Ke):n=new i,n}static registerMaterial(t,e){Bm[t]=e}},ga=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},is=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ll=class extends _s{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},cl=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new en(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):zt(l),r.manager.itemError(t)}},i,n)}parse(t){let e={},i={};function n(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),y=Hr(m.type,g),_;return m.isInstancedInterleavedBuffer?_=new ll(y,m.stride,m.meshPerAttribute):_=new _s(y,m.stride),_.uuid=m.uuid,m.usage!==void 0&&_.setUsage(m.usage),e[p]=_,_}function r(f,p){if(i[p]!==void 0)return i[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return i[p]=g,g}let a=t.isInstancedBufferGeometry?new is:new Ht;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let f=Hr(o.type,o.array);a.setIndex(new Wt(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],v;if(p.isInterleavedBufferAttribute){let m=n(t.data,p.data);v=new $n(m,p.itemSize,p.offset,p.normalized)}else{let m=Hr(p.type,p.array);p.isInstancedBufferAttribute?v=new gi(m,p.itemSize,p.normalized,p.meshPerAttribute):v=new Wt(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],v=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],_;if(y.isInterleavedBufferAttribute){let M=n(t.data,y.data);_=new $n(M,y.itemSize,y.offset,y.normalized)}else{let M=Hr(y.type,y.array);_=new Wt(M,y.itemSize,y.normalized)}y.name!==void 0&&(_.name=y.name),y.usage!==void 0&&_.setUsage(y.usage),y.gpuType!==void 0&&(_.gpuType=y.gpuType),v.push(_)}a.morphAttributes[f]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let v=d[f],m=v.count===null?1/0:v.count;a.addGroup(v.start,m,v.materialIndex)}let h=t.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new $e().fromJSON(h)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Yd={},Iu=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=this.path===""?ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new en(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){n!==void 0&&n(d),zt("ObjectLoader: Can't parse "+t+".",d.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+t)),zt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},i,n)}async loadAsync(t,e){let i=this,n=this.path===""?ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;let r=new en(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await i.parseAsync(o)}parse(t,e){let i=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,n),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,i),u=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),e!==void 0){let d=!1;for(let h in a)if(a[h].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),n=this.parseGeometries(t.geometries,i),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,n,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Yd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let i=0,n=t.length;i<n;i++){let r=new bs().fromJSON(t[i]);e[r.uuid]=r}return e}parseSkeletons(t,e){let i={},n={};if(e.traverse(function(r){r.isBone&&(n[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new yo().fromJSON(t[r],n);i[o.uuid]=o}return i}parseGeometries(t,e){let i={};if(t!==void 0){let n=new cl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=n.parse(l);break;default:l.type in Cm?o=Cm[l.type].fromJSON(l,e):l.type in Yd?o=Yd[l.type].fromJSON(l,e):bt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),i[l.uuid]=o}}return i}parseMaterials(t,e){let i={},n={};if(t!==void 0){let r=new ol;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];i[l.uuid]===void 0&&(i[l.uuid]=r.parse(l)),n[l.uuid]=i[l.uuid]}}return n}parseAnimations(t){let e={};if(t!==void 0)for(let i=0;i<t.length;i++){let n=t[i],r=ws.parse(n);e[r.uuid]=r}return e}parseImages(t,e){let i=this,n={},r;function a(l){return l=i.manager.resolveURL(l),i.manager.itemStart(l),r.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:i.resourcePath+c;return a(u)}else return l.data?{data:Hr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new pa(e);r=new As(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=t.length;c<u;c++){let d=t[c],h=d.url;if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new ei(g.data,g.width,g.height)))}n[d.uuid]=new ki(f)}else{let f=o(d.url);n[d.uuid]=new ki(f)}}}return n}async parseImagesAsync(t){let e=this,i={},n;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await n.loadAsync(l)}else return a.data?{data:Hr(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){n=new As(this.manager),n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new ei(p.data,p.width,p.height)))}i[l.uuid]=new ki(u)}else{let u=await r(l.url);i[l.uuid]=new ki(u)}}}return i}parseTextures(t,e){function i(r,a){return typeof r=="number"?r:(bt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let n={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&bt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&bt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,u;Array.isArray(c)?(u=new ys,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new ei:u=new Oe,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=i(o.mapping,Ux)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=i(o.wrap[0],zm),u.wrapT=i(o.wrap[1],zm)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=i(o.minFilter,Hm)),o.magFilter!==void 0&&(u.magFilter=i(o.magFilter,Hm)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),n[o.uuid]=u}return n}parseObject(t,e,i,n,r){let a;function o(h){return e[h]===void 0&&bt("ObjectLoader: Undefined geometry",h),e[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let m=h[p];i[m]===void 0&&bt("ObjectLoader: Undefined material",m),f.push(i[m])}return f}return i[h]===void 0&&bt("ObjectLoader: Undefined material",h),i[h]}}function c(h){return n[h]===void 0&&bt("ObjectLoader: Undefined texture",h),n[h]}let u,d;switch(t.type){case"Scene":a=new Fi,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new pt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new go(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new mo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new He(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new es(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new sl(t.color,t.intensity);break;case"DirectionalLight":a=new cr(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new nl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new rl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new il(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new or(t.color,t.groundColor,t.intensity);break;case"LightProbe":let h=new ma().fromArray(t.sh);a=new al(h,t.intensity);break;case"SkinnedMesh":u=o(t.geometry),d=l(t.material),a=new _o(u,d),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":u=o(t.geometry),d=l(t.material),a=new Zt(u,d);break;case"InstancedMesh":u=o(t.geometry),d=l(t.material);let f=t.count,p=t.instanceMatrix,v=t.instanceColor;a=new Mo(u,d,f),a.instanceMatrix=new gi(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new gi(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":u=o(t.geometry),d=l(t.material),a=new So(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),a.geometry=u,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new ti().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new $e().fromJSON(m.boundingSphere)),Ue(oe({},m),{boundingBox:g,boundingSphere:y})}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new $e().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new ti().fromJSON(t.boundingBox));break;case"LOD":a=new xo;break;case"Line":a=new fn(o(t.geometry),l(t.material));break;case"LineLoop":a=new bo(o(t.geometry),l(t.material));break;case"LineSegments":a=new Ai(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new js(o(t.geometry),l(t.material));break;case"Sprite":a=new vo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new pi;break;case"Bone":a=new Kr;break;default:a=new Re}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new A().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let h=t.children;for(let f=0;f<h.length;f++)a.add(this.parseObject(h[f],e,i,n,r))}if(t.animations!==void 0){let h=t.animations;for(let f=0;f<h.length;f++){let p=h[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let h=t.levels;for(let f=0;f<h.length;f++){let p=h[f],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let n=e[i.skeleton];n===void 0?bt("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(n,i.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let i=e.target,n=t.getObjectByProperty("uuid",i);n!==void 0?e.target=n:e.target=new Re}})}},Ux={UVMapping:gl,CubeReflectionMapping:nn,CubeRefractionMapping:Un,EquirectangularReflectionMapping:fr,EquirectangularRefractionMapping:pr},zm={RepeatWrapping:Qi,ClampToEdgeWrapping:di,MirroredRepeatWrapping:kr},Hm={NearestFilter:Ce,NearestMipmapNearestFilter:Ma,NearestMipmapLinearFilter:vl,LinearFilter:le,LinearMipmapNearestFilter:bh,LinearMipmapLinearFilter:Bi},Zd=new WeakMap,Lu=class extends vi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=hn.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Zd.has(a)===!0?(n&&n(Zd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return hn.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){n&&n(c),Zd.set(l,c),hn.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});hn.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Qc,va=class{static getContext(){return Qc===void 0&&(Qc=new(window.AudioContext||window.webkitAudioContext)),Qc}static setContext(t){Qc=t}},Du=class extends vi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new en(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),u=va.getContext(),d=t+"#decode";r.manager.itemStart(d),u.decodeAudioData(c,function(h){e(h),r.manager.itemEnd(d)}).catch(function(h){o(h),r.manager.itemEnd(d)})}catch(c){o(c)}},i,n);function o(l){n?n(l):zt(l),r.manager.itemError(t)}}},Vm=new Bt,Gm=new Bt,zs=new Bt,Nu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new He,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new He,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,zs.copy(t.projectionMatrix);let n=e.eyeSep/2,r=n*e.near/e.focus,a=e.near*Math.tan(qs*e.fov*.5)/e.zoom,o,l;Gm.elements[12]=-n,Vm.elements[12]=n,o=-a*e.aspect+r,l=a*e.aspect+r,zs.elements[0]=2*e.near/(l-o),zs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(zs),o=-a*e.aspect-r,l=a*e.aspect-r,zs.elements[0]=2*e.near/(l-o),zs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(zs)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Gm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Vm),this.cameraR.matrixWorldNeedsUpdate=!0}},Fr=-90,Or=1,ur=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new He(Fr,Or,t,e);n.layers=this.layers,this.add(n);let r=new He(Fr,Or,t,e);r.layers=this.layers,this.add(r);let a=new He(Fr,Or,t,e);a.layers=this.layers,this.add(a);let o=new He(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new He(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new He(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ul=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},hl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Fx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Fx(){this._document.hidden===!1&&this.reset()}var Hs=new A,Jd=new Ge,Ox=new A,Vs=new A,Gs=new A,Uu=class extends Re{constructor(){super(),this.type="AudioListener",this.context=va.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new hl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Hs,Jd,Ox),Vs.set(0,0,-1).applyQuaternion(Jd),Gs.set(0,1,0).applyQuaternion(Jd),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Hs.x,i),e.positionY.linearRampToValueAtTime(Hs.y,i),e.positionZ.linearRampToValueAtTime(Hs.z,i),e.forwardX.linearRampToValueAtTime(Vs.x,i),e.forwardY.linearRampToValueAtTime(Vs.y,i),e.forwardZ.linearRampToValueAtTime(Vs.z,i),e.upX.linearRampToValueAtTime(Gs.x,i),e.upY.linearRampToValueAtTime(Gs.y,i),e.upZ.linearRampToValueAtTime(Gs.z,i)}else e.setPosition(Hs.x,Hs.y,Hs.z),e.setOrientation(Vs.x,Vs.y,Vs.z,Gs.x,Gs.y,Gs.z)}},dl=class extends Re{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){bt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){bt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){bt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){bt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){bt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(bt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){bt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(bt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},ks=new A,km=new Ge,Bx=new A,Ws=new A,Fu=class extends dl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,i){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=i,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ks,km,Bx),Ws.set(0,0,1).applyQuaternion(km);let e=this.panner;if(e.positionX){let i=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(ks.x,i),e.positionY.linearRampToValueAtTime(ks.y,i),e.positionZ.linearRampToValueAtTime(ks.z,i),e.orientationX.linearRampToValueAtTime(Ws.x,i),e.orientationY.linearRampToValueAtTime(Ws.y,i),e.orientationZ.linearRampToValueAtTime(Ws.z,i)}else e.setPosition(ks.x,ks.y,ks.z),e.setOrientation(Ws.x,Ws.y,Ws.z)}},Ou=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let i=0;i<e.length;i++)t+=e[i];return t/e.length}},fl=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,r,a;switch(e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){Ge.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;Ge.multiplyQuaternionsFlat(t,a,t,e,t,i),Ge.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},sp="\\[\\]\\.:\\/",zx=new RegExp("["+sp+"]","g"),rp="[^"+sp+"]",Hx="[^"+sp.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",rp),Gx=/(WCOD+)?/.source.replace("WCOD",Hx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rp),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rp),qx=new RegExp("^"+Vx+Gx+kx+Wx+"$"),Xx=["material","materials","bones","map"],jc=["__proto__","constructor","prototype"],uf=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(t){let e=qx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Xx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(jc.includes(i)||jc.includes(e.objectIndex)||jc.includes(n)||jc.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=uf;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=sn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let i=0,n=arguments.length;i!==n;++i)t[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,i=this._paths,n=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let u=0,d=arguments.length;u!==d;++u){let h=arguments[u],f=h.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(h);for(let v=0,m=a;v!==m;++v)r[v].push(new Ae(h,i[v],n[v]))}else if(p<c){o=t[p];let v=--c,m=t[v];e[m.uuid]=p,t[p]=m,e[f]=v,t[v]=h;for(let g=0,y=a;g!==y;++g){let _=r[g],M=_[v],w=_[p];_[p]=M,w===void 0&&(w=new Ae(h,i[g],n[g])),_[v]=w}}else t[p]!==o&&zt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=e[c];if(u!==void 0&&u>=r){let d=r++,h=t[d];e[h.uuid]=u,t[u]=h,e[c]=d,t[d]=l;for(let f=0,p=n;f!==p;++f){let v=i[f],m=v[d],g=v[u];v[u]=m,v[d]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,d=e[u];if(d!==void 0)if(delete e[u],d<r){let h=--r,f=t[h],p=--a,v=t[p];d!==h&&(e[f.uuid]=d),t[d]=f,h!==p&&(e[v.uuid]=h),t[h]=v,t.pop();for(let m=0,g=n;m!==g;++m){let y=i[m],_=y[h],M=y[p];y[d]=_,y[h]=M,y.pop()}}else{let h=--a,f=t[h];d!==h&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,v=n;p!==v;++p){let m=i[p];m[d]=m[h],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let i=this._bindingsIndicesByPath,n=i[t],r=this._bindings;if(n!==void 0)return r[n];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,d=new Array(c);n=r.length,i[t]=n,a.push(t),o.push(e),r.push(d);for(let h=u,f=l.length;h!==f;++h){let p=l[h];d[h]=new Ae(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,i=e[t];if(i!==void 0){let n=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=n[o];e[c]=i,a[i]=l,a.pop(),r[i]=r[o],r.pop(),n[i]=n[o],n.pop()}}},pl=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:ps,endingEnd:ps};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ff,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ph:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case tc:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===Of;if(t===0)return r===-1?n:a&&(r&1)===1?e-n:n;if(i===Uf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings,r=n.endingStart,a=n.endingEnd;if(i?(n.endingStart=ms,n.endingEnd=ms):(t?n.endingStart=this.zeroSlopeAtStart?ms:ps:n.endingStart=qr,e?n.endingEnd=this.zeroSlopeAtEnd?ms:ps:n.endingEnd=qr),n.endingStart!==r||n.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},Yx=new Float32Array(1),zu=class extends Ni{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let d=0;d!==r;++d){let h=n[d],f=h.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=e&&e._propertyBindings[d].binding.parsedPath;p=new fl(Ae.create(i,f,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot.set(i,t)}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let d=o.actionByRoot,h=(t._localRoot||this._root).uuid;d.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n.get(e);a===void 0&&(a=new Map,n.set(e,a)),a.set(i,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a.get(n),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(n)}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new ha(new Float32Array(2),new Float32Array(2),1,Yx),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?ws.findByName(n,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=tc),l!==void 0){let d=l.actionByRoot.get(r);if(d!==void 0&&d.blendMode===i)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new pl(this,a,e,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?ws.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(n)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n.get(i);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(c)}n.delete(i)}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a of i.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let n=this._bindingsByRootAndName,r=n.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Hu=class extends Jr{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isRenderTarget3D=!0,this.depth=i;for(let r=0;r<this.textures.length;r++){let a=new Jn(null,t,e,i);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(n)}},Vu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Zx=0,Gu=class extends Ni{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Zx++}),this.name="",this.usage=ec,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let i=0,n=e.length;i<n;i++){let r=e[i];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},ku=class{constructor(t,e,i,n,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=i,this.elementSize=n,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Wm=new Bt,Wu=class{constructor(t,e,i=0,n=1/0){this.ray=new Kn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wm),this}intersectObject(t,e=!0,i=[]){return hf(t,this,i,e),i.sort(qm),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)hf(t[n],this,i,e);return i.sort(qm),i}};function qm(s,t){return s.distance-t.distance}function hf(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)hf(r[a],t,e,!0)}}var qu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,bt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Xu=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Yu=class{constructor(t=1,e=0,i=0){this.radius=t,this.theta=e,this.y=i}set(t,e,i){return this.radius=t,this.theta=e,this.y=i,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+i*i),this.theta=Math.atan2(t,i),this.y=e,this}clone(){return new this.constructor().copy(this)}},up=class up{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};up.prototype.isMatrix2=!0;var Zu=up,Xm=new tt,ml=class{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ym=new A,tu=new A,Br=new A,zr=new A,$d=new A,Jx=new A,$x=new A,Ju=class{constructor(t=new A,e=new A){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ym.subVectors(t,this.start),tu.subVectors(this.end,this.start);let i=tu.dot(tu);if(i===0)return 0;let r=tu.dot(Ym)/i;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,i){let n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(t,e=Jx,i=$x){let n=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,u=t.end;Br.subVectors(c,o),zr.subVectors(u,l),$d.subVectors(o,l);let d=Br.dot(Br),h=zr.dot(zr),f=zr.dot($d);if(d<=n&&h<=n)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(d<=n)r=0,a=f/h,a=Qt(a,0,1);else{let p=Br.dot($d);if(h<=n)a=0,r=Qt(-p/d,0,1);else{let v=Br.dot(zr),m=d*h-v*v;m!==0?r=Qt((v*f-p*h)/m,0,1):r=0,a=(v*r+f)/h,a<0?(a=0,r=Qt(-p/d,0,1)):a>1&&(a=1,r=Qt((v-p)/d,0,1))}}return e.copy(o).addScaledVector(Br,r),i.copy(l).addScaledVector(zr,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Zm=new A,$u=class extends Re{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let i=new Ht,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;n.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}i.setAttribute("position",new wt(n,3));let r=new li({fog:!1,toneMapped:!1});this.cone=new Ai(i,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Zm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Zm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},fs=new A,eu=new Bt,Kd=new Bt,Ku=class extends Ai{constructor(t){let e=sg(t),i=new Ht,n=[],r=[];for(let c=0;c<e.length;c++){let u=e[c];u.parent&&u.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new wt(n,3)),i.setAttribute("color",new wt(r,3));let a=new li({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new pt(255),l=new pt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,i=this.geometry,n=i.getAttribute("position");Kd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(eu.multiplyMatrices(Kd,o.matrixWorld),fs.setFromMatrixPosition(eu),n.setXYZ(a,fs.x,fs.y,fs.z),eu.multiplyMatrices(Kd,o.parent.matrixWorld),fs.setFromMatrixPosition(eu),n.setXYZ(a+1,fs.x,fs.y,fs.z),a+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let n=this.geometry.getAttribute("color");for(let r=0;r<n.count;r+=2)n.setXYZ(r,t.r,t.g,t.b),n.setXYZ(r+1,e.r,e.g,e.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function sg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...sg(s.children[e]));return t}var Qu=class extends Zt{constructor(t,e,i){let n=new In(e,4,2),r=new ji({wireframe:!0,fog:!1,toneMapped:!1});super(n,r),this.light=t,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Kx=new A,Jm=new pt,$m=new pt,ju=class extends Re{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let n=new la(e);n.rotateY(Math.PI*.5),this.material=new ji({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=n.getAttribute("position"),a=new Float32Array(r.count*3);n.setAttribute("color",new Wt(a,3)),this.add(new Zt(n,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Jm.copy(this.light.color),$m.copy(this.light.groundColor);for(let i=0,n=e.count;i<n;i++){let r=i<n/2?Jm:$m;e.setXYZ(i,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(Kx.setFromMatrixPosition(this.light.matrixWorld).negate())}},th=class extends Ai{constructor(t=10,e=10,i=4473924,n=8947848){i=new pt(i),n=new pt(n);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let h=0,f=0,p=-o;h<=e;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=h===r?i:n;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let u=new Ht;u.setAttribute("position",new wt(l,3)),u.setAttribute("color",new wt(c,3));let d=new li({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},eh=class extends Ai{constructor(t=10,e=16,i=8,n=64,r=4473924,a=8947848){r=new pt(r),a=new pt(a);let o=[],l=[];if(e>1)for(let d=0;d<e;d++){let h=d/e*(Math.PI*2),f=Math.sin(h)*t,p=Math.cos(h)*t;o.push(0,0,0),o.push(f,0,p);let v=d&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let d=0;d<i;d++){let h=d&1?r:a,f=t-t/i*d;for(let p=0;p<n;p++){let v=p/n*(Math.PI*2),m=Math.sin(v)*f,g=Math.cos(v)*f;o.push(m,0,g),l.push(h.r,h.g,h.b),v=(p+1)/n*(Math.PI*2),m=Math.sin(v)*f,g=Math.cos(v)*f,o.push(m,0,g),l.push(h.r,h.g,h.b)}}let c=new Ht;c.setAttribute("position",new wt(o,3)),c.setAttribute("color",new wt(l,3));let u=new li({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Km=new A,iu=new A,Qm=new A,ih=class extends Re{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",e===void 0&&(e=1);let n=new Ht;n.setAttribute("position",new wt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new li({fog:!1,toneMapped:!1});this.lightPlane=new fn(n,r),this.add(this.lightPlane),n=new Ht,n.setAttribute("position",new wt([0,0,0,0,0,1],3)),this.targetLine=new fn(n,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Km.setFromMatrixPosition(this.light.matrixWorld),iu.setFromMatrixPosition(this.light.target.matrixWorld),Qm.subVectors(iu,Km),this.lightPlane.lookAt(iu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(iu),this.targetLine.scale.z=Qm.length()}},nu=new A,We=new vn,nh=class extends Ai{constructor(t){let e=new Ht,i=new li({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){n.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(n.length/3-1)}e.setAttribute("position",new wt(n,3)),e.setAttribute("color",new wt(r,3)),super(e,i),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new pt(16755200),u=new pt(16711680),d=new pt(43775),h=new pt(16777215),f=new pt(3355443);this.setColors(c,u,d,h,f)}setColors(t,e,i,n,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,i.r,i.g,i.b),o.setXYZ(33,i.r,i.g,i.b),o.setXYZ(34,i.r,i.g,i.b),o.setXYZ(35,i.r,i.g,i.b),o.setXYZ(36,i.r,i.g,i.b),o.setXYZ(37,i.r,i.g,i.b),o.setXYZ(38,n.r,n.g,n.b),o.setXYZ(39,n.r,n.g,n.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,i=1,n=1,r,a;if(We.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Di)r=-1,a=1;else if(this.camera.coordinateSystem===gs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ye("c",e,t,We,0,0,r),Ye("t",e,t,We,0,0,a),Ye("n1",e,t,We,-i,-n,r),Ye("n2",e,t,We,i,-n,r),Ye("n3",e,t,We,-i,n,r),Ye("n4",e,t,We,i,n,r),Ye("f1",e,t,We,-i,-n,a),Ye("f2",e,t,We,i,-n,a),Ye("f3",e,t,We,-i,n,a),Ye("f4",e,t,We,i,n,a),Ye("u1",e,t,We,i*.7,n*1.1,r),Ye("u2",e,t,We,-i*.7,n*1.1,r),Ye("u3",e,t,We,0,n*2,r),Ye("cf1",e,t,We,-i,0,a),Ye("cf2",e,t,We,i,0,a),Ye("cf3",e,t,We,0,-n,a),Ye("cf4",e,t,We,0,n,a),Ye("cn1",e,t,We,-i,0,r),Ye("cn2",e,t,We,i,0,r),Ye("cn3",e,t,We,0,-n,r),Ye("cn4",e,t,We,0,n,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ye(s,t,e,i,n,r,a){nu.set(n,r,a).unproject(i);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],nu.x,nu.y,nu.z)}}var su=new ti,sh=class extends Ai{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(24),r=new Ht;r.setIndex(new Wt(i,1)),r.setAttribute("position",new Wt(n,3)),super(r,new li({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&su.setFromObject(this.object),su.isEmpty())return;let t=su.min,e=su.max,i=this.geometry.attributes.position,n=i.array;n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=t.x,n[4]=e.y,n[5]=e.z,n[6]=t.x,n[7]=t.y,n[8]=e.z,n[9]=e.x,n[10]=t.y,n[11]=e.z,n[12]=e.x,n[13]=e.y,n[14]=t.z,n[15]=t.x,n[16]=e.y,n[17]=t.z,n[18]=t.x,n[19]=t.y,n[20]=t.z,n[21]=e.x,n[22]=t.y,n[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},rh=class extends Ai{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ht;r.setIndex(new Wt(i,1)),r.setAttribute("position",new wt(n,3)),super(r,new li({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ah=class extends fn{constructor(t,e=1,i=16776960){let n=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ht;a.setAttribute("position",new wt(r,3)),a.computeBoundingSphere(),super(a,new li({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ht;l.setAttribute("position",new wt(o,3)),l.computeBoundingSphere(),this.add(new Zt(l,new ji({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},jm=new A,ru,Qd,oh=class extends Re{constructor(t=new A(0,0,1),e=new A(0,0,0),i=1,n=16776960,r=i*.2,a=r*.2){super(),this.type="ArrowHelper",ru===void 0&&(ru=new Ht,ru.setAttribute("position",new wt([0,0,0,0,1,0],3)),Qd=new Ms(.5,1,5,1),Qd.translate(0,-.5,0)),this.position.copy(e),this.line=new fn(ru,new li({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Zt(Qd,new ji({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{jm.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(jm,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},lh=class extends Ai{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],n=new Ht;n.setAttribute("position",new wt(e,3)),n.setAttribute("color",new wt(i,3));let r=new li({vertexColors:!0,toneMapped:!1});super(n,r),this.type="AxesHelper"}setColors(t,e,i){let n=new pt,r=this.geometry.attributes.color.array;return n.set(t),n.toArray(r,0),n.toArray(r,3),n.set(e),n.toArray(r,6),n.toArray(r,9),n.set(i),n.toArray(r,12),n.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ch=class{constructor(){this.type="ShapePath",this.color=new pt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Ss,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,n){return this.currentPath.quadraticCurveTo(t,e,i,n),this}bezierCurveTo(t,e,i,n,r,a){return this.currentPath.bezierCurveTo(t,e,i,n,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],v=c[f];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function e(l,c){let u=c.getCenter(new tt);if(t(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let v=l[p],m=l[(p+1)%f];if(v.y>d!=m.y>d){let g=v.x+(d-v.y)*(m.x-v.x)/(m.y-v.y);h.push(g)}}return h.length>1&&(h.sort((p,v)=>p-v),u.x=(h[0]+h[1])/2),u}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(bt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let n=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Ki.area(c);if(u===0)continue;let d=new ml;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}n(c.winding)===n(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new bs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Ss;u.curves=l.subPath.curves,c.holes.push(u)}return a}},uh=class extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Yn=Qx();function Qx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function jx(s){Math.abs(s)>65504&&bt("DataUtils.toHalfFloat(): Value out of range."),s=Qt(s,-65504,65504),Yn.floatView[0]=s;let t=Yn.uint32View[0],e=t>>23&511;return Yn.baseTable[e]+((t&8388607)>>Yn.shiftTable[e])}function t_(s){let t=s>>10;return Yn.uint32View[0]=Yn.mantissaTable[Yn.offsetTable[t]+(s&1023)]+Yn.exponentTable[t],Yn.floatView[0]}var xa=class{static toHalfFloat(t){return jx(t)}static fromHalfFloat(t){return t_(t)}};function e_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function i_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function n_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Oh(s,t,e,i){let n=s_(i);switch(e){case Rh:return s*t;case Ml:return s*t/n.components*n.byteLength;case Sa:return s*t/n.components*n.byteLength;case Mn:return s*t*2/n.components*n.byteLength;case Sl:return s*t*2/n.components*n.byteLength;case Ch:return s*t*3/n.components*n.byteLength;case mi:return s*t*4/n.components*n.byteLength;case bl:return s*t*4/n.components*n.byteLength;case ba:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Al:return Math.max(s,16)*Math.max(t,8)/4;case El:case wl:return Math.max(s,8)*Math.max(t,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Aa:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ra:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s_(s){switch(s){case xi:case Eh:return{byteLength:1,components:1};case mr:case Th:case Qe:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case Ci:case xl:case ii:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var hh=class{static contain(t,e){return e_(t,e)}static cover(t,e){return i_(t,e)}static fill(t){return n_(t)}static getByteLength(t,e,i,n){return Oh(t,e,i,n)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wg(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function r_(s){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(n);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p_=`#ifdef USE_BATCHING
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
#endif`,m_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C_=`#define PI 3.141592653589793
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
} // validated`,P_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ANISOTROPY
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
#endif`,Q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,ny=`uniform sampler2D dfgLUT;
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
}`,sy=`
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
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
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,Sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,By=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#ifdef USE_TRANSMISSION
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aM=`uniform sampler2D t2D;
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`uniform float backgroundBlurriness;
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`#include <common>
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
}`,dM=`#if DEPTH_PACKING == 3200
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
}`,fM=`#define DISTANCE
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
}`,pM=`#define DISTANCE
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`uniform float scale;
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
}`,xM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,yM=`uniform vec3 diffuse;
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
}`,MM=`#define LAMBERT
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
}`,SM=`#define LAMBERT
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
}`,bM=`#define MATCAP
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
}`,EM=`#define MATCAP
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
}`,TM=`#define NORMAL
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
}`,wM=`#define NORMAL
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
}`,AM=`#define PHONG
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
}`,RM=`#define PHONG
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
}`,CM=`#define STANDARD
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
}`,PM=`#define STANDARD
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
}`,IM=`#define TOON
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
}`,LM=`#define TOON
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
}`,DM=`uniform float size;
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,FM=`uniform vec3 color;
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
}`,OM=`uniform float rotation;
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
}`,BM=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:a_,alphahash_pars_fragment:o_,alphamap_fragment:l_,alphamap_pars_fragment:c_,alphatest_fragment:u_,alphatest_pars_fragment:h_,aomap_fragment:d_,aomap_pars_fragment:f_,batching_pars_vertex:p_,batching_vertex:m_,begin_vertex:g_,beginnormal_vertex:v_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:y_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:E_,color_fragment:T_,color_pars_fragment:w_,color_pars_vertex:A_,color_vertex:R_,common:C_,defaultnormal_vertex:P_,displacementmap_pars_vertex:I_,displacementmap_vertex:L_,emissivemap_fragment:D_,emissivemap_pars_fragment:N_,colorspace_fragment:U_,colorspace_pars_fragment:F_,envmap_fragment:O_,envmap_common_pars_fragment:B_,envmap_pars_fragment:z_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:K_,envmap_vertex:V_,fog_vertex:G_,fog_pars_vertex:k_,fog_fragment:W_,fog_pars_fragment:q_,gradientmap_pars_fragment:X_,lightmap_pars_fragment:Y_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:J_,lights_pars_begin:$_,lights_toon_fragment:Q_,lights_toon_pars_fragment:j_,lights_phong_fragment:ty,lights_phong_pars_fragment:ey,lights_physical_fragment:iy,lights_physical_pars_fragment:ny,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:ay,lightprobes_pars_fragment:oy,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:hy,map_fragment:dy,map_pars_fragment:fy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:vy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:yy,morphtarget_pars_vertex:My,morphtarget_vertex:Sy,normal_fragment_begin:by,normal_fragment_maps:Ey,normal_pars_fragment:Ty,normal_pars_vertex:wy,normal_vertex:Ay,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Ly,opaque_fragment:Dy,packing:Ny,premultiplied_alpha_fragment:Uy,project_vertex:Fy,dithering_fragment:Oy,dithering_pars_fragment:By,roughnessmap_fragment:zy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Gy,shadowmap_vertex:ky,shadowmask_pars_fragment:Wy,skinbase_vertex:qy,skinning_pars_vertex:Xy,skinning_vertex:Yy,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:$y,tonemapping_fragment:Ky,tonemapping_pars_fragment:Qy,transmission_fragment:jy,transmission_pars_fragment:tM,uv_pars_fragment:eM,uv_pars_vertex:iM,uv_vertex:nM,worldpos_vertex:sM,background_vert:rM,background_frag:aM,backgroundCube_vert:oM,backgroundCube_frag:lM,cube_vert:cM,cube_frag:uM,depth_vert:hM,depth_frag:dM,distance_vert:fM,distance_frag:pM,equirect_vert:mM,equirect_frag:gM,linedashed_vert:vM,linedashed_frag:xM,meshbasic_vert:_M,meshbasic_frag:yM,meshlambert_vert:MM,meshlambert_frag:SM,meshmatcap_vert:bM,meshmatcap_frag:EM,meshnormal_vert:TM,meshnormal_frag:wM,meshphong_vert:AM,meshphong_frag:RM,meshphysical_vert:CM,meshphysical_frag:PM,meshtoon_vert:IM,meshtoon_frag:LM,points_vert:DM,points_frag:NM,shadow_vert:UM,shadow_frag:FM,sprite_vert:OM,sprite_frag:BM},Pa=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ys(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qi(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Cs});r.uniforms.tEquirect.value=e;let a=new Zt(n,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=le),new ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Hh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ur(1,10,null),this._boxMesh=new Zt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===nn||t.mapping===Un?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vh(s,t,e){return new Pa(s,{minFilter:Bi,generateMipmaps:t,type:Qe,colorSpace:Wi,depthBuffer:e})}function Ia(s,t,e){return new ce({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:ui,blending:Cs,depthTest:!1,depthWrite:!1})}function rg(s){return Ia(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ag(s){return Ia(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zM=256,og=256,HM=512,fp=class{constructor(t){this._cubeMapGenerator=new Hh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ic(6/r),16),zM),o=Math.min(2*a,og),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vh(a,!1,!1),i.texture.minFilter=le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=VM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===nn||t.mapping===Un?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ic(n),og),HM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function VM(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Sn={basic:{uniforms:Ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ei([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ei([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ei([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ei([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ei([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ei([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Ei([At.common,At.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Ei([At.lights,At.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Sn.physical={uniforms:Ei([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Bh={r:0,b:0,g:0},GM=new Bt,Ag=new ee;Ag.set(-1,0,0,0,1,0,0,0,1);function kM(s,t,e,i,n,r){let a=new pt(0),o=n===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===nn||x===Un||x===fr||x===pr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new fp(s)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let b=!1,x=v(w);x===null?_(a,o):x&&x.isColor&&(_(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Zt(new qi(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:gr(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GM.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,(u!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Zt(new ci(2,2),new ce({name:"BackgroundMaterial",uniforms:gr(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(Bh,ep(s)),e.buffers.color.setClear(Bh.r,Bh.g,Bh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:g,addToRenderList:y,dispose:M}}function WM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(L,O,U,z,k){let $=!1,V=d(L,z,U,O);r!==V&&(r=V,c(r.object)),$=f(L,z,U,k),$&&p(L,z,U,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(L,O,U,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function d(L,O,U,z){let k=z.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let V=L.isInstancedMesh===!0?L.id:0,j=$[V];j===void 0&&(j={},$[V]=j);let X=j[U.id];X===void 0&&(X={},j[U.id]=X);let it=X[k];return it===void 0&&(it=h(l()),X[k]=it),it}function h(L){let O=[],U=[],z=[];for(let k=0;k<e;k++)O[k]=0,U[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,O,U,z){let k=r.attributes,$=O.attributes,V=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let B=k[X],I=$[X];if(I===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(I=L.instanceColor)),B===void 0||B.attribute!==I||I&&B.data!==I.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(L,O,U,z){let k={},$=O.attributes,V=0,j=U.getAttributes();for(let X in j)if(j[X].location>=0){let B=$[X];B===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(B=L.instanceColor));let I={};I.attribute=B,B&&B.data&&(I.data=B.data),k[X]=I,V++}r.attributes=k,r.attributesNum=V,r.index=z}function v(){let L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let U=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;U[L]=1,z[L]===0&&(s.enableVertexAttribArray(L),z[L]=1),k[L]!==O&&(s.vertexAttribDivisor(L,O),k[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let U=0,z=O.length;U<z;U++)O[U]!==L[U]&&(s.disableVertexAttribArray(U),O[U]=0)}function _(L,O,U,z,k,$,V){V===!0?s.vertexAttribIPointer(L,O,U,k,$):s.vertexAttribPointer(L,O,U,z,k,$)}function M(L,O,U,z){v();let k=z.attributes,$=U.getAttributes(),V=O.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let it=k[j];if(it===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let B=it.normalized,I=it.itemSize,Ft=t.get(it);if(Ft===void 0)continue;let Z=Ft.buffer,ht=Ft.type,Et=Ft.bytesPerElement,Vt=ht===s.INT||ht===s.UNSIGNED_INT||it.gpuType===xl;if(it.isInterleavedBufferAttribute){let ct=it.data,Dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Me=it.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Lt=0;Lt<X.locationSize;Lt++)g(X.location+Lt,ct.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)m(X.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Lt=0;Lt<X.locationSize;Lt++)_(X.location+Lt,I/X.locationSize,ht,B,Dt*Et,(Me+I/X.locationSize*Lt)*Et,Vt)}else{if(it.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct,it.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ct=0;ct<X.locationSize;ct++)m(X.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ct=0;ct<X.locationSize;ct++)_(X.location+ct,I/X.locationSize,ht,B,I*Et,I/X.locationSize*ct*Et,Vt)}}else if(V!==void 0){let B=V[j];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(X.location,B);break;case 3:s.vertexAttrib3fv(X.location,B);break;case 4:s.vertexAttrib4fv(X.location,B);break;default:s.vertexAttrib1fv(X.location,B)}}}}y()}function w(){P();for(let L in i){let O=i[L];for(let U in O){let z=O[U];for(let k in z){let $=z[k];for(let V in $)u($[V].object),delete $[V];delete z[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let U in O){let z=O[U];for(let k in z){let $=z[k];for(let V in $)u($[V].object),delete $[V];delete z[k]}}delete i[L.id]}function x(L){for(let O in i){let U=i[O];for(let z in U){let k=U[z];if(k[L.id]===void 0)continue;let $=k[L.id];for(let V in $)u($[V].object),delete $[V];delete k[L.id]}}}function S(L){for(let O in i){let U=i[O],z=L.isInstancedMesh===!0?L.id:0,k=U[z];if(k!==void 0){for(let $ in k){let V=k[$];for(let j in V)u(V[j].object),delete V[j];delete k[$]}delete U[z],Object.keys(U).length===0&&delete i[O]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function qM(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function XM(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==mi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==ii&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(bt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:b}}function YM(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Li,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,_=y*4,M=g.clippingState||null;l.value=M,M=u(p,h,_,f);for(let w=0;w!==_;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=f;_!==v;++_,M+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var lg=256,ZM=3,JM=20,Rg=256,Cg=16,$M=3,KM=new A,QM=new pt,vr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=KM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(QM));let m=new ur(i,n,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lg,ic(t))}_fromTexture(t,e){t.mapping===nn||t.mapping===Un?this._setSize(t.image.length===0?lg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Vh(t,!1,!1),i=Math.log2(t)-ZM;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jM(),this._integrationMaterial=tS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cg);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-$M)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rg*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eS());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function jM(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rg}u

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
	`)}function tS(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`)}function eS(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JM}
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
	`)}function iS(s){let t=new WeakMap,e=new WeakMap,i=null;function n(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===fr||f===pr)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Pa(p.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===fr||f===pr,v=f===nn||f===Un;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new vr(s)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new vr(s)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===fr?h.mapping=nn:f===pr&&(h.mapping=Un),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function nS(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fi("WebGLRenderer: "+i+" extension not supported."),n}}}function sS(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,_=m.count>=65535?Qs:Ks,M=new _(Math.ceil(y/3)*6,1),w=M.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,P=0;S<y;S+=3){let R=x[S+0],L=x[S+1],O=x[S+2];w[P++]=R,w[P++]=L,w[P++]=L,w[P++]=O,w[P++]=O,w[P++]=R}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,R=x+1,L=x+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=P}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function rS(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function aS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function oS(s,t,e){let i=new WeakMap,n=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*d),x=new Zs(b,M,w,d);x.type=ii,x.needsUpdate=!0;let S=_*4;for(let R=0;R<d;R++){let L=m[R],O=g[R],U=y[R],z=M*w*4*R;for(let k=0;k<L.count;k++){let $=k*S;f===!0&&(n.fromBufferAttribute(L,k),b[z+$+0]=n.x,b[z+$+1]=n.y,b[z+$+2]=n.z,b[z+$+3]=0),p===!0&&(n.fromBufferAttribute(O,k),b[z+$+4]=n.x,b[z+$+5]=n.y,b[z+$+6]=n.z,b[z+$+7]=0),v===!0&&(n.fromBufferAttribute(U,k),b[z+$+8]=n.x,b[z+$+9]=n.y,b[z+$+10]=n.z,b[z+$+11]=U.itemSize===4?n.w:1)}}h={count:d,texture:x,size:new tt(M,w)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function lS(s,t,e,i,n){let r=new WeakMap;function a(c){let u=n.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var cS={[vh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[ya]:"CUSTOM_TONE_MAPPING"};function uS(s,t,e,i,n,r){let a=new De(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ht;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Zt(u,d),f=new es(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,_=[],M=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<_.length;S++){let P=_[S];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let x=a.width,S=a.height;_.length>0&&o===null&&(o=new De(x,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new De(x,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&_.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new tn(x,S),r===!0&&(c.format=yn,c.type=Is)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<_.length;R++){let L=_[R];L.setSize&&L.setSize(x,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===_n&&_.length===0)return!1;if(y=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=_n,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let P=a,R=o;for(let L=0;L<_.length;L++){let O=_[L];O.enabled!==!1&&(O.render(b,R,P,S),O.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},xe.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let L=cS[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(y),b.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Pg=new Oe,Ig=new tn(1,1),Lg=new ta(1),Dg=new Zs,Ng=new Jn,Ug=new ys,cg=[],ug=[],hg=new Float32Array(16),dg=new Float32Array(9),fg=new Float32Array(4);function La(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=cg[n];if(r===void 0&&(r=new Float32Array(n),cg[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gh(s,t){let e=ug[t];e===void 0&&(e=new Int32Array(t),ug[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function hS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function fS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function pS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function mS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;fg.set(i),s.uniformMatrix2fv(this.addr,!1,fg),si(e,i)}}function gS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;dg.set(i),s.uniformMatrix3fv(this.addr,!1,dg),si(e,i)}}function vS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;hg.set(i),s.uniformMatrix4fv(this.addr,!1,hg),si(e,i)}}function xS(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _S(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function yS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function MS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function SS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function ES(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function TS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function kh(s){return s.version===0&&(s.compareFunction=Nh,s.needsUpdate=!0),s}function wS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=kh(Ig):r=Pg,e.setTexture2D(t||r,n)}function AS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ng,n)}function RS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kh(Lg):r=Ug,e.setTextureCube(t||r,n)}function CS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dg,n)}function PS(s){switch(s){case 5126:return hS;case 35664:return dS;case 35665:return fS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return vS;case 5124:case 35670:return xS;case 35667:case 35671:return _S;case 35668:case 35672:return yS;case 35669:case 35673:return MS;case 5125:return SS;case 36294:return bS;case 36295:return ES;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return AS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return CS}}function IS(s,t){s.uniform1fv(this.addr,t)}function LS(s,t){let e=La(t,this.size,2);s.uniform2fv(this.addr,e)}function DS(s,t){let e=La(t,this.size,3);s.uniform3fv(this.addr,e)}function NS(s,t){let e=La(t,this.size,4);s.uniform4fv(this.addr,e)}function US(s,t){let e=La(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function FS(s,t){let e=La(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function OS(s,t){let e=La(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function BS(s,t){s.uniform1iv(this.addr,t)}function zS(s,t){s.uniform2iv(this.addr,t)}function HS(s,t){s.uniform3iv(this.addr,t)}function VS(s,t){s.uniform4iv(this.addr,t)}function GS(s,t){s.uniform1uiv(this.addr,t)}function kS(s,t){s.uniform2uiv(this.addr,t)}function WS(s,t){s.uniform3uiv(this.addr,t)}function qS(s,t){s.uniform4uiv(this.addr,t)}function XS(s,t,e){let i=this.cache,n=t.length,r=Gh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kh(Ig):a=Pg;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function YS(s,t,e){let i=this.cache,n=t.length,r=Gh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ng,r[a])}function ZS(s,t,e){let i=this.cache,n=t.length,r=Gh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kh(Lg):a=Ug;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function JS(s,t,e){let i=this.cache,n=t.length,r=Gh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Dg,r[a])}function $S(s){switch(s){case 5126:return IS;case 35664:return LS;case 35665:return DS;case 35666:return NS;case 35674:return US;case 35675:return FS;case 35676:return OS;case 5124:case 35670:return BS;case 35667:case 35671:return zS;case 35668:case 35672:return HS;case 35669:case 35673:return VS;case 5125:return GS;case 36294:return kS;case 36295:return WS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return XS;case 35679:case 36299:case 36307:return YS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}var pp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=PS(e.type)}},mp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$S(e.type)}},gp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},hp=/(\w+)(\])?(\[|\.)?/g;function pg(s,t){s.seq.push(t),s.map[t.id]=t}function KS(s,t,e){let i=s.name,n=i.length;for(hp.lastIndex=0;;){let r=hp.exec(i),a=hp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){pg(e,c===void 0?new pp(o,s,t):new mp(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new gp(o),pg(e,d)),e=d}}}var Ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);KS(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function mg(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var QS=37297,jS=0;function tb(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var gg=new ee;function eb(s){xe._getMatrix(gg,xe.workingColorSpace,s);let t=`mat3( ${gg.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vg(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tb(s.getShaderSource(t),o)}else return r}function ib(s,t){let e=eb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nb={[vh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[yh]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[ya]:"Custom"};function sb(s,t){let e=nb[t];return e===void 0?(bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zh=new A;function rb(){xe.getLuminanceCoefficients(zh);let s=zh.x.toFixed(4),t=zh.y.toFixed(4),e=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function ob(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lb(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function sc(s){return s!==""}function xg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(s){return s.replace(cb,ub)}function ub(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vp(e)}var hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(s){return s.replace(hb,db)}function db(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Mg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var fb={[Rs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function pb(s){return fb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[Un]:"ENVMAP_MODE_REFRACTION"};function gb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":mb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vb={[_a]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function xb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":vb[s.combine]||"ENVMAP_BLENDING_NONE"}function _b(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=pb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gb(e),d=xb(e),h=ab(e),f=ob(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(v=[Mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[Mg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?se.tonemapping_pars_fragment:"",e.toneMapping!==_n?sb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,ib("linearToOutputTexel",e.outputColorSpace),rb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sc).join(`
`)),a=vp(a),a=xg(a,e),a=_g(a,e),o=vp(o),o=xg(o,e),o=_g(o,e),a=yg(a),o=yg(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,_=g+m+o,M=mg(n,n.VERTEX_SHADER,y),w=mg(n,n.FRAGMENT_SHADER,_);n.attachShader(p,M),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(M)||"",U=n.getShaderInfoLog(w)||"",z=L.trim(),k=O.trim(),$=U.trim(),V=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,w);else{let X=vg(n,M,"vertex"),it=vg(n,w,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+X+`
`+it)}else z!==""?bt("WebGLProgram: Program Info Log:",z):(k===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:$,prefix:m}})}n.deleteShader(M),n.deleteShader(w),x=new Ca(n,p),S=lb(n,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,QS)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var yb=0,xp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _p(t),e.set(t,i)),i}},_p=class{constructor(t){this.id=yb++,this.code=t,this.usedTimes=0}};function Mb(s){return s===Mn||s===Aa||s===Ra}function Sb(s,t,e,i,n,r){let a=new Js,o=new xp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,R,L,O){let U=R.fog,z=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||k,$),j=h[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&bt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,B=it!==void 0?it.length:0,I=0;z.morphAttributes.position!==void 0&&(I=1),z.morphAttributes.normal!==void 0&&(I=2),z.morphAttributes.color!==void 0&&(I=3);let Ft,Z,ht,Et;if(j){let St=Sn[j];Ft=St.vertexShader,Z=St.fragmentShader}else{Ft=x.vertexShader,Z=x.fragmentShader;let St=o.getVertexShaderStage(x),ae=o.getFragmentShaderStage(x);o.update(x,St,ae),ht=St.id,Et=ae.id}let Vt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Dt=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,Lt=!!x.map,re=!!x.matcap,me=!!V,nt=me&&V.isPMREMTexture===!0,mt=!!x.aoMap,dt=!!x.lightMap,Ct=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,Xt=!!x.displacementMap,kt=!!x.emissiveMap,Kt=!!x.metalnessMap,ge=!!x.roughnessMap,he=x.anisotropy>0,F=x.clearcoat>0,Be=x.diffuseRoughness>0,ue=x.dispersion>0,we=x.retroreflectivity>0,ut=x.iridescence>0,Ie=x.sheen>0,Jt=x.transmission>0,jt=he&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,E=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,at=Be&&!!x.diffuseRoughnessMap,et=ut&&!!x.iridescenceMap,lt=ut&&!!x.iridescenceThicknessMap,vt=Ie&&!!x.sheenColorMap,Q=Ie&&!!x.sheenRoughnessMap,K=!!x.specularMap,gt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,D=Jt&&!!x.transmissionMap,J=Jt&&!!x.thicknessMap,rt=!!x.gradientMap,ot=!!x.alphaMap,_t=x.alphaTest>0,Tt=!!x.alphaHash,$t=!!x.extensions,st=_n;x.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(st=s.toneMapping);let ie=nt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ot={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:Z,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&L.instanceColor!==null,instancingMorph:Dt&&L.morphTexture!==null,outputColorSpace:Vt===null?s.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:re,envMap:me,envMapMode:me&&V.mapping,envMapPMREM:nt,envMapMaxLod:nt?ie.length-1:null,envMapSize:nt?ie[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Ct,normalMap:xt,displacementMap:Xt,emissiveMap:kt,normalMapObjectSpace:xt&&x.normalMapType===Gf,normalMapTangentSpace:xt&&x.normalMapType===Fn,packedNormalMap:xt&&x.normalMapType===Fn&&Mb(x.normalMap.format),metalnessMap:Kt,roughnessMap:ge,anisotropy:he,anisotropyMap:jt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Be,diffuseRoughnessMap:at,dispersion:ue,retroreflection:we,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Ie,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:K,specularColorMap:gt,specularIntensityMap:Pt,transmission:Jt,transmissionMap:D,thicknessMap:J,gradientMap:rt,opaque:x.transparent===!1&&x.blending===dr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:_t,alphaHash:Tt,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:Ct&&f(x.bumpMap.channel),normalMapUv:xt&&f(x.normalMap.channel),displacementMapUv:Xt&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:Kt&&f(x.metalnessMap.channel),roughnessMapUv:ge&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Pt&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||he),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Lt||ot),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:I,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===ui,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=h[x.type],P;if(S){let R=Sn[S];P=ip.clone(R.uniforms)}else P=x.uniforms;return P}function _(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new _b(s,S,x,n),c.push(P),u.set(S,P)),P}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function bb(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Eb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Sg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bg(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=p,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let _=o(h,f,p,v,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function c(h,f,p,v,m,g){let y=o(h,f,p,v,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function u(h,f){e.length>1&&e.sort(h||Eb),i.length>1&&i.sort(f||Sg),n.length>1&&n.sort(f||Sg)}function d(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:u}}function Tb(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new bg,s.set(i,[a])):n>=r.length?(a=new bg,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function wb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new pt};break;case"SpotLight":e={position:new A,direction:new A,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Ab(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Rb=0;function Cb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Pb(s){let t=new wb,e=Ab(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new A,r=new Bt,a=new Bt;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,y=0,_=0,M=0,w=0,b=0,x=0,S=0,P=0;c.sort(Cb);for(let L=0,O=c.length;L<O;L++){let U=c[L],z=U.color,k=U.intensity,$=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Mn?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*k,d+=z.g*k,h+=z.b*k;else if(U.isSunLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,it=e.get(U);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=V;let B=X.getViewportCount();for(let I=0;I<B;I++)i.sunShadowMatrix[v+I]=X.getMatrix(I),i.sunShadowCascade[v+I]=X._cascadeData[I];v+=B,p++}i.sun[f]=j,f++}else if(U.isDirectionalLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,it=e.get(U);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=U.shadow.matrix,w++}i.directional[m]=j,m++}else if(U.isSpotLight){let j=t.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(z).multiplyScalar(k),j.distance=$,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[y]=j;let X=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,X.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[y]=X.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=V,x++}y++}else if(U.isRectAreaLight){let j=t.get(U);j.color.copy(z).multiplyScalar(k),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),i.rectArea[_]=j,_++}else if(U.isPointLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let X=U.shadow,it=e.get(U);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=U.shadow.matrix,b++}i.point[g]=j,g++}else if(U.isHemisphereLight){let j=t.get(U);j.skyColor.copy(U.color).multiplyScalar(k),j.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[M]=j,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=S,i.version=Rb++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let M=c[y];if(M.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),h++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Eg(s){let t=new Pb(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ib(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Eg(s),t.set(n,[o])):r>=a.length?(o=new Eg(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
}`,Nb=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Ub=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Tg=new Bt,nc=new A,dp=new A;function Fb(s,t,e){let i=new Pn,n=new tt,r=new tt,a=new pe,o=new Ts,l=new ua,c={},u=e.maxTextureSize,d={[ns]:ui,[ui]:ns,[Ze]:Ze},h=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Lb,fragmentShader:Db}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===mf&&(bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Cs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){let $=b[z],V=$.shadow;if(V===void 0){bt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let j=V.getFrameExtents();n.multiply(j),r.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/j.x),n.x=r.x*j.x,V.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/j.y),n.y=r.y*j.y,V.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hr){if($.isPointLight){bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new De(n.x,n.y,{format:Mn,type:Qe,minFilter:le,magFilter:le,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new tn(n.x,n.y,ii),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=dn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce}else $.isPointLight?(V.map=new Pa(n.x),V.map.depthTexture=new ta(n.x,Ci)):(V.map=new De(n.x,n.y),V.map.depthTexture=new tn(n.x,n.y,Ci)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=dn,this.type===Rs?(V.map.depthTexture.compareFunction=X?Dh:Lh,V.map.depthTexture.minFilter=le,V.map.depthTexture.magFilter=le):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let it=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,S);let B=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let I=0;I<it;I++){let Ft=V.getCamera(I);if($.isPointLight){let Z=V.camera,ht=V.matrix,Et=$.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),nc.setFromMatrixPosition($.matrixWorld),Z.position.copy(nc),dp.copy(Z.position),dp.add(Nb[I]),Z.up.copy(Ub[I]),Z.lookAt(dp),Z.updateMatrixWorld(),ht.makeTranslation(-nc.x,-nc.y,-nc.z),Tg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Tg,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,I),s.clear();else{I===0&&(s.setRenderTarget(V.map),s.clear());let Z=V.getViewport(I);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=V.getFrustum(I),M(x,S,Ft,$,B,this.type)}V.isPointLightShadow!==!0&&this.type===hr&&y(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,L)};function y(b,x){let S=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new De(n.x,n.y,{format:Mn,type:Qe}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,h,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,v,null)}function _(b,x,S,P){let R=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,U=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let k=z[U];k===void 0&&(k=R.clone(),z[U]=k,x.addEventListener("dispose",w)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,P===hr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=S}return R}function M(b,x,S,P,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===hr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=t.update(b),k=b.material;if(Array.isArray(k)){let $=z.groups;for(let V=0,j=$.length;V<j;V++){let X=$[V],it=k[X.materialIndex];if(it&&it.visible){let B=_(b,it,P,L);b.onBeforeShadow(s,b,x,S,z,B,X),s.renderBufferDirect(S,null,z,B,b,X),b.onAfterShadow(s,b,x,S,z,B,X)}}}else if(k.visible){let $=_(b,k,P,L);b.onBeforeShadow(s,b,x,S,z,$,null),s.renderBufferDirect(S,null,z,$,b,null),b.onAfterShadow(s,b,x,S,z,$,null)}}let U=b.children;for(let z=0,k=U.length;z<k;z++)M(U[z],x,S,P,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Ob(s,t){function e(){let D=!1,J=new pe,rt=null,ot=new pe(0,0,0,0);return{setMask:function(_t){rt!==_t&&!D&&(s.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){D=_t},setClear:function(_t,Tt,$t,st,ie){ie===!0&&(_t*=st,Tt*=st,$t*=st),J.set(_t,Tt,$t,st),ot.equals(J)===!1&&(s.clearColor(_t,Tt,$t,st),ot.copy(J))},reset:function(){D=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,rt=null,ot=null,_t=null;return{setReversed:function(Tt){if(J!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),J=Tt;let st=_t;_t=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(Tt){Tt?ct(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Tt){rt!==Tt&&!D&&(s.depthMask(Tt),rt=Tt)},setFunc:function(Tt){if(J&&(Tt=Z0[Tt]),ot!==Tt){switch(Tt){case ro:s.depthFunc(s.NEVER);break;case ao:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case lo:s.depthFunc(s.EQUAL);break;case co:s.depthFunc(s.GEQUAL);break;case uo:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=Tt}},setLocked:function(Tt){D=Tt},setClear:function(Tt){_t!==Tt&&(_t=Tt,J&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){D=!1,rt=null,ot=null,_t=null,J=!1}}}function n(){let D=!1,J=null,rt=null,ot=null,_t=null,Tt=null,$t=null,st=null,ie=null;return{setTest:function(Ot){D||(Ot?ct(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!D&&(s.stencilMask(Ot),J=Ot)},setFunc:function(Ot,St,ae){(rt!==Ot||ot!==St||_t!==ae)&&(s.stencilFunc(Ot,St,ae),rt=Ot,ot=St,_t=ae)},setOp:function(Ot,St,ae){(Tt!==Ot||$t!==St||st!==ae)&&(s.stencilOp(Ot,St,ae),Tt=Ot,$t=St,st=ae)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ie!==Ot&&(s.clearStencil(Ot),ie=Ot)},reset:function(){D=!1,J=null,rt=null,ot=null,_t=null,Tt=null,$t=null,st=null,ie=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,M=null,w=null,b=null,x=null,S=new pt(0,0,0),P=0,R=!1,L=null,O=null,U=null,z=null,k=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=j>=2);let it=null,B={},I=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Z=new pe().fromArray(I),ht=new pe().fromArray(Ft);function Et(D,J,rt,ot){let _t=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(D,Tt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<rt;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(J+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Tt}let Vt={};Vt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Vt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Vt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(Xs),xt(!1),Xt(fh),ct(s.CULL_FACE),dt(Cs);function ct(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function Dt(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Me(D,J){return D===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===J&&h[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),h[s.DRAW_FRAMEBUFFER]=J,h[s.READ_FRAMEBUFFER]=J,!0):h[D]===J?!1:(s.bindFramebuffer(D,J),h[D]=J,!0)}function Lt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),h[D]||null}function re(D,J){let rt=p,ot=!1;if(D){rt=f.get(J),rt===void 0&&(rt=[],f.set(J,rt));let _t=D.textures;if(rt.length!==_t.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,$t=_t.length;Tt<$t;Tt++)rt[Tt]=s.COLOR_ATTACHMENT0+Tt;rt.length=_t.length,ot=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(rt)}function me(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let nt={[Nn]:s.FUNC_ADD,[gf]:s.FUNC_SUBTRACT,[vf]:s.FUNC_REVERSE_SUBTRACT};nt[xf]=s.MIN,nt[_f]=s.MAX;let mt={[yf]:s.ZERO,[xn]:s.ONE,[Mf]:s.SRC_COLOR,[gh]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[Tf]:s.DST_COLOR,[bf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[rs]:s.ONE_MINUS_SRC_ALPHA,[wf]:s.ONE_MINUS_DST_COLOR,[Ef]:s.ONE_MINUS_DST_ALPHA,[Rf]:s.CONSTANT_COLOR,[Cf]:s.ONE_MINUS_CONSTANT_COLOR,[Pf]:s.CONSTANT_ALPHA,[If]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,J,rt,ot,_t,Tt,$t,st,ie,Ot){if(D===Cs){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),D!==ss){if(D!==g||Ot!==R){if((y!==Nn||w!==Nn)&&(s.blendEquation(s.FUNC_ADD),y=Nn,w=Nn),Ot)switch(D){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",D);break}else switch(D){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ph:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",D);break}_=null,M=null,b=null,x=null,S.set(0,0,0),P=0,g=D,R=Ot}return}_t=_t||J,Tt=Tt||rt,$t=$t||ot,(J!==y||_t!==w)&&(s.blendEquationSeparate(nt[J],nt[_t]),y=J,w=_t),(rt!==_||ot!==M||Tt!==b||$t!==x)&&(s.blendFuncSeparate(mt[rt],mt[ot],mt[Tt],mt[$t]),_=rt,M=ot,b=Tt,x=$t),(st.equals(S)===!1||ie!==P)&&(s.blendColor(st.r,st.g,st.b,ie),S.copy(st),P=ie),g=D,R=!1}function Ct(D,J){D.side===Ze?Dt(s.CULL_FACE):ct(s.CULL_FACE);let rt=D.side===ui;J&&(rt=!rt),xt(rt),D.blending===dr&&D.transparent===!1?dt(Cs):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ot=D.stencilWrite;o.setTest(ot),ot&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Xt(D){D!==ff?(ct(s.CULL_FACE),D!==O&&(D===fh?s.cullFace(s.BACK):D===pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),O=D}function kt(D){D!==U&&(V&&s.lineWidth(D),U=D)}function Kt(D,J,rt){D?(ct(s.POLYGON_OFFSET_FILL),(z!==J||k!==rt)&&(z=J,k=rt,a.getReversed()&&(J=-J,rt=-rt),s.polygonOffset(J,rt))):Dt(s.POLYGON_OFFSET_FILL)}function ge(D){D?ct(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function he(D){D===void 0&&(D=s.TEXTURE0+$-1),it!==D&&(s.activeTexture(D),it=D)}function F(D,J,rt){rt===void 0&&(it===null?rt=s.TEXTURE0+$-1:rt=it);let ot=B[rt];ot===void 0&&(ot={type:void 0,texture:void 0},B[rt]=ot),(ot.type!==D||ot.texture!==J)&&(it!==rt&&(s.activeTexture(rt),it=rt),s.bindTexture(D,J||Vt[D]),ot.type=D,ot.texture=J)}function Be(){let D=B[it];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ue(){try{s.compressedTexImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function we(){try{s.compressedTexImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function ut(){try{s.texSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ie(){try{s.texSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Jt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function E(){try{s.texStorage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function H(){try{s.texImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function at(){try{s.texImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function et(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function lt(D,J){d[D]!==J&&(s.pixelStorei(D,J),d[D]=J)}function vt(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function Q(D){ht.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ht.copy(D))}function K(D,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let ot=rt.get(D);ot===void 0&&(ot=s.getUniformBlockIndex(J,D.name),s.uniformBlockBinding(J,ot,ot),rt.set(D,ot))}function gt(D,J,rt){let _t=c.get(J).get(D);l[_t]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,rt),l[_t]=rt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},it=null,B={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,M=null,w=null,b=null,x=null,S=new pt(0,0,0),P=0,R=!1,L=null,O=null,U=null,z=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Dt,bindFramebuffer:Me,getBoundFramebuffer:Lt,drawBuffers:re,useProgram:me,setBlending:dt,setMaterial:Ct,setFlipSided:xt,setCullFace:Xt,setLineWidth:kt,setPolygonOffset:Kt,setScissorTest:ge,activeTexture:he,bindTexture:F,unbindTexture:Be,compressedTexImage2D:ue,compressedTexImage3D:we,texImage2D:H,texImage3D:at,pixelStorei:lt,getParameter:et,updateUBOMapping:K,uniformBlockBinding:gt,texStorage2D:C,texStorage3D:E,texSubImage2D:ut,texSubImage3D:Ie,compressedTexSubImage2D:Jt,compressedTexSubImage3D:jt,scissor:vt,viewport:Q,reset:Pt}}function Bb(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function g(C,E){return m?new OffscreenCanvas(C,E):Yr("canvas")}function y(C,E,H){let at=1,et=jt(C);if((et.width>H||et.height>H)&&(at=H/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let lt=Math.floor(at*et.width),vt=Math.floor(at*et.height);h===void 0&&(h=g(lt,vt));let Q=E?g(lt,vt):h;return Q.width=lt,Q.height=vt,Q.getContext("2d").drawImage(C,0,0,lt,vt),bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+vt+")."),Q}else return"data"in C&&bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function _(C){return C.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,E,H,at,et,lt=!1){if(C!==null){if(s[C]!==void 0)return s[C];bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===s.RED&&(H===s.FLOAT&&(Q=s.R32F),H===s.HALF_FLOAT&&(Q=s.R16F),H===s.UNSIGNED_BYTE&&(Q=s.R8),H===s.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),H===s.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.R8UI),H===s.UNSIGNED_SHORT&&(Q=s.R16UI),H===s.UNSIGNED_INT&&(Q=s.R32UI),H===s.BYTE&&(Q=s.R8I),H===s.SHORT&&(Q=s.R16I),H===s.INT&&(Q=s.R32I)),E===s.RG&&(H===s.FLOAT&&(Q=s.RG32F),H===s.HALF_FLOAT&&(Q=s.RG16F),H===s.UNSIGNED_BYTE&&(Q=s.RG8),H===s.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),H===s.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RG8UI),H===s.UNSIGNED_SHORT&&(Q=s.RG16UI),H===s.UNSIGNED_INT&&(Q=s.RG32UI),H===s.BYTE&&(Q=s.RG8I),H===s.SHORT&&(Q=s.RG16I),H===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),H===s.UNSIGNED_INT&&(Q=s.RGB32UI),H===s.BYTE&&(Q=s.RGB8I),H===s.SHORT&&(Q=s.RGB16I),H===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),H===s.UNSIGNED_INT&&(Q=s.RGBA32UI),H===s.BYTE&&(Q=s.RGBA8I),H===s.SHORT&&(Q=s.RGBA16I),H===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),H===s.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),E===s.RGBA){let K=lt?Xr:xe.getTransfer(et);H===s.FLOAT&&(Q=s.RGBA32F),H===s.HALF_FLOAT&&(Q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Q=K===Te?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),H===s.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,E){let H;return C?E===null||E===Ci||E===Is?H=s.DEPTH24_STENCIL8:E===ii?H=s.DEPTH32F_STENCIL8:E===mr&&(H=s.DEPTH24_STENCIL8,bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===Is?H=s.DEPTH_COMPONENT24:E===ii?H=s.DEPTH_COMPONENT32F:E===mr&&(H=s.DEPTH_COMPONENT16),H}function S(C,E){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ce&&C.minFilter!==le?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),v.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(C){U(C.target)}function O(C){z(C.target)}function U(C){C.removeEventListener("dispose",L),R(C),$(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",O),R(C),j(C)}function k(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):U(E))}p.clear(),d.clear()}function $(C){let E=i.get(C);if(E.__webglInit===void 0)return;let H=C.source,at=f.get(H);if(at){let et=at[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(C),Object.keys(at).length===0&&f.delete(H)}i.remove(C)}function V(C){let E=i.get(C);s.deleteTexture(E.__webglTexture);let H=C.source,at=f.get(H);delete at[E.__cacheKey],a.memory.textures--}function j(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&U(H),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let lt=0;lt<E.__webglFramebuffer[et].length;lt++)s.deleteFramebuffer(E.__webglFramebuffer[et][lt]);else s.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)s.deleteFramebuffer(E.__webglFramebuffer[et]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=C.textures;for(let et=0,lt=at.length;et<lt;et++){let vt=i.get(at[et]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(at[et])}i.remove(C)}let X=0;function it(){X=0}function B(){return X}function I(C){X=C}function Ft(){let C=X;return C>=n.maxTextures&&bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ht(C,E){let H=i.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let at=C.image;if(at===null)bt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)bt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Et(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,E);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function Vt(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,E);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function ct(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Ct(H,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let Dt={[Qi]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[kr]:s.MIRRORED_REPEAT},Me={[Ce]:s.NEAREST,[Ma]:s.NEAREST_MIPMAP_NEAREST,[vl]:s.NEAREST_MIPMAP_LINEAR,[le]:s.LINEAR,[bh]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},Lt={[Wf]:s.NEVER,[Nh]:s.ALWAYS,[qf]:s.LESS,[Lh]:s.LEQUAL,[Xf]:s.EQUAL,[Dh]:s.GEQUAL,[Yf]:s.GREATER,[Zf]:s.NOTEQUAL};function re(C,E){let H=E.magFilter,at=E.minFilter;if(E.type===ii&&E.format!==dn&&E.format!==yn&&t.has("OES_texture_float_linear")===!1&&((H!==Ce||at!==Ce&&at!==Ma)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ce,at=at!==Ce&&at!==le&&E.mipmaps.length>0?Ma:Ce),s.texParameteri(C,s.TEXTURE_WRAP_S,Dt[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Dt[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Dt[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Me[H]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Me[at]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ce||E.minFilter!==vl&&E.minFilter!==Bi||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function me(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),P(E));let at=E.source,et=f.get(at);et===void 0&&(et={},f.set(at,et));let lt=Z(E);if(lt!==C.__cacheKey){et[lt]===void 0&&(et[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[lt].usedTimes++;let vt=et[C.__cacheKey];vt!==void 0&&(et[C.__cacheKey].usedTimes--,vt.usedTimes===0&&V(E)),C.__cacheKey=lt,C.__webglTexture=et[lt].texture}return H}function nt(C,E,H){return Math.floor(Math.floor(C/H)/E)}function mt(C,E,H,at){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,at,E.data);else{lt.sort((Pt,D)=>Pt.start-D.start);let vt=0;for(let Pt=1;Pt<lt.length;Pt++){let D=lt[vt],J=lt[Pt],rt=D.start+D.count,ot=nt(J.start,E.width,4),_t=nt(D.start,E.width,4);J.start<=rt+1&&ot===_t&&nt(J.start+J.count-1,E.width,4)===ot?D.count=Math.max(D.count,J.start+J.count-D.start):(++vt,lt[vt]=J)}lt.length=vt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Pt=0,D=lt.length;Pt<D;Pt++){let J=lt[Pt],rt=Math.floor(J.start/4),ot=Math.ceil(J.count/4),_t=rt%E.width,Tt=Math.floor(rt/E.width),$t=ot,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,_t,Tt,$t,st,H,at,E.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function dt(C,E,H){let at=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=s.TEXTURE_3D);let et=me(C,E),lt=E.source;e.bindTexture(at,C.__webglTexture,s.TEXTURE0+H);let vt=i.get(lt);if(lt.version!==vt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let st=xe.getPrimaries(xe.workingColorSpace),ie=E.colorSpace===On?null:xe.getPrimaries(E.colorSpace),Ot=E.colorSpace===On||st===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,n.maxTextureSize);K=Jt(E,K);let gt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),D=b(E.internalFormat,gt,Pt,E.normalized,E.colorSpace,E.isVideoTexture);re(at,E);let J,rt=E.mipmaps,ot=E.isVideoTexture!==!0,_t=vt.__version===void 0||et===!0,Tt=lt.dataReady,$t=S(E,K);if(E.isDepthTexture)D=x(E.format===yn,E.type),_t&&(ot?e.texStorage2D(s.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,gt,Pt,null));else if(E.isDataTexture)if(rt.length>0){ot&&_t&&e.texStorage2D(s.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let st=0,ie=rt.length;st<ie;st++)J=rt[st],ot?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,gt,Pt,J.data):e.texImage2D(s.TEXTURE_2D,st,D,J.width,J.height,0,gt,Pt,J.data);E.generateMipmaps=!1}else ot?(_t&&e.texStorage2D(s.TEXTURE_2D,$t,D,K.width,K.height),Tt&&mt(E,K,gt,Pt)):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,gt,Pt,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,rt[0].width,rt[0].height,K.depth);for(let st=0,ie=rt.length;st<ie;st++)if(J=rt[st],E.format!==mi)if(gt!==null)if(ot){if(Tt)if(E.layerUpdates.size>0){let Ot=Oh(J.width,J.height,E.format,E.type);for(let St of E.layerUpdates){let ae=J.data.subarray(St*Ot/J.data.BYTES_PER_ELEMENT,(St+1)*Ot/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,St,J.width,J.height,1,gt,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,gt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,D,J.width,J.height,K.depth,0,J.data,0,0);else bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,gt,Pt,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,D,J.width,J.height,K.depth,0,gt,Pt,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&_t&&e.texStorage2D(s.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let st=0,ie=rt.length;st<ie;st++)J=rt[st],E.format!==mi?gt!==null?ot?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,st,D,J.width,J.height,0,J.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,gt,Pt,J.data):e.texImage2D(s.TEXTURE_2D,st,D,J.width,J.height,0,gt,Pt,J.data)}else if(E.isDataArrayTexture)if(ot){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,K.width,K.height,K.depth),Tt)if(E.layerUpdates.size>0){let st=Oh(K.width,K.height,E.format,E.type);for(let ie of E.layerUpdates){let Ot=K.data.subarray(ie*st/K.data.BYTES_PER_ELEMENT,(ie+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,K.width,K.height,1,gt,Pt,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,gt,Pt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,gt,Pt,K.data);else if(E.isData3DTexture)ot?(_t&&e.texStorage3D(s.TEXTURE_3D,$t,D,K.width,K.height,K.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,gt,Pt,K.data)):e.texImage3D(s.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,gt,Pt,K.data);else if(E.isFramebufferTexture){if(_t)if(ot)e.texStorage2D(s.TEXTURE_2D,$t,D,K.width,K.height);else{let st=K.width,ie=K.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,D,st,ie,0,gt,Pt,null),st>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),d.add(E),st.onpaint=ae=>{let ze=ae.changedElements;for(let Pi of d)ze.includes(Pi.image)&&(Pi.needsUpdate=!0)},st.requestPaint();return}let ie;try{ie=st.getElementImageDefaultSize(K)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;st.requestPaint();return}let Ot=Math.ceil(ie.width),St=Math.ceil(ie.height);if(Ot===0||St===0)return;(_t||C.__width!==Ot||C.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,St,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Ot,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&_t){let st=jt(rt[0]);e.texStorage2D(s.TEXTURE_2D,$t,D,st.width,st.height)}for(let st=0,ie=rt.length;st<ie;st++)J=rt[st],ot?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,gt,Pt,J):e.texImage2D(s.TEXTURE_2D,st,D,gt,Pt,J);E.generateMipmaps=!1}else if(ot){if(_t){let st=jt(K);e.texStorage2D(s.TEXTURE_2D,$t,D,st.width,st.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Pt,K)}else e.texImage2D(s.TEXTURE_2D,0,D,gt,Pt,K);_(E)&&E.mipmapsAutoUpdate===!0&&M(at),vt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ct(C,E,H){if(E.image.length!==6)return;let at=me(C,E),et=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let lt=i.get(et);if(et.version!==lt.__version||at===!0){e.activeTexture(s.TEXTURE0+H);let vt=xe.getPrimaries(xe.workingColorSpace),Q=E.colorSpace===On?null:xe.getPrimaries(E.colorSpace),K=E.colorSpace===On||vt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,Pt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!gt&&!Pt?D[St]=y(E.image[St],!0,n.maxCubemapSize):D[St]=Pt?E.image[St].image:E.image[St],D[St]=Jt(E,D[St]);let J=D[0],rt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),_t=b(E.internalFormat,rt,ot,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,$t=lt.__version===void 0||at===!0,st=et.dataReady,ie=S(E,J);re(s.TEXTURE_CUBE_MAP,E);let Ot;if(E.isDepthTexture){if(_t=x(E.format===yn,E.type),$t)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,J.width,J.height,0,rt,ot,null)}else if(gt){Tt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,_t,J.width,J.height);for(let St=0;St<6;St++){Ot=D[St].mipmaps;for(let ae=0;ae<Ot.length;ae++){let ze=Ot[ae];E.format!==mi?rt!==null?Tt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,0,0,ze.width,ze.height,rt,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,_t,ze.width,ze.height,0,ze.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,0,0,ze.width,ze.height,rt,ot,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae,_t,ze.width,ze.height,0,rt,ot,ze.data)}}}else{if(Ot=E.mipmaps,Tt&&$t){Ot.length>0&&ie++;let St=jt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,_t,St.width,St.height)}for(let St=0;St<6;St++)if(Pt){Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,rt,ot,D[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,D[St].width,D[St].height,0,rt,ot,D[St].data);for(let ae=0;ae<Ot.length;ae++){let Pi=Ot[ae].image[St].image;Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,0,0,Pi.width,Pi.height,rt,ot,Pi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,_t,Pi.width,Pi.height,0,rt,ot,Pi.data)}}else{Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ot,D[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,rt,ot,D[St]);for(let ae=0;ae<Ot.length;ae++){let ze=Ot[ae];Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,0,0,rt,ot,ze.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ae+1,_t,rt,ot,ze.image[St])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),lt.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function xt(C,E,H,at,et,lt){let vt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),K=b(H.internalFormat,vt,Q,H.normalized,H.colorSpace),gt=i.get(E),Pt=i.get(H);if(Pt.__renderTarget=E,!gt.__hasExternalTextures){let D=Math.max(1,E.width>>lt),J=Math.max(1,E.height>>lt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,K,D,J,E.depth,0,vt,Q,null):e.texImage2D(et,lt,K,D,J,0,vt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,et,Pt.__webglTexture,0,we(E)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,et,Pt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(C,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){let at=E.depthTexture,et=at&&at.isDepthTexture?at.type:null,lt=x(E.stencilBuffer,et),vt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(E),lt,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(E),lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,C)}else{let at=E.textures;for(let et=0;et<at.length;et++){let lt=at[et],vt=r.convert(lt.format,lt.colorSpace),Q=r.convert(lt.type),K=b(lt.internalFormat,vt,Q,lt.normalized,lt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(E),K,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(E),K,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,K,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(C,E,H){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(E.depthTexture);et.__renderTarget=E;let lt=at?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),at?ct(E.depthTexture,0):ht(E.depthTexture,0);let vt=et.__webglTexture,Q=we(E),K=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,gt=E.depthTexture.format===yn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===dn)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,vt,0);else if(E.depthTexture.format===yn)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(C){let E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=at}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)kt(E.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],C,0):kt(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=s.createRenderbuffer(),Xt(E.__webglDepthbuffer[at],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Xt(E.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(C,E,H){let at=i.get(C);E!==void 0&&xt(at.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Kt(C)}function he(C){let E=C.texture,H=i.get(C),at=i.get(E);C.addEventListener("dispose",O),P(C);let et=C.textures,lt=C.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=E.version,a.memory.textures++),lt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[Q][K]=s.createFramebuffer()}else H.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(vt)for(let Q=0,K=et.length;Q<K;Q++){let gt=i.get(et[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let K=et[Q];H.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let gt=r.convert(K.format,K.colorSpace),Pt=r.convert(K.type),D=b(K.internalFormat,gt,Pt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),J=we(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),re(s.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)xt(H.__webglFramebuffer[Q][K],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,K);else xt(H.__webglFramebuffer[Q],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,K=et.length;Q<K;Q++){let gt=et[Q],Pt=i.get(gt),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Pt.__webglTexture),re(D,gt),xt(H.__webglFramebuffer,C,gt,s.COLOR_ATTACHMENT0+Q,D,0),_(gt)&&M(D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),re(Q,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)xt(H.__webglFramebuffer[K],C,E,s.COLOR_ATTACHMENT0,Q,K);else xt(H.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,Q,0);_(E)?M(Q):E.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kt(C)}function F(C){let E=C.textures;for(let H=0,at=E.length;H<at;H++){let et=E[H];if(_(et)&&et.mipmapsAutoUpdate===!0){let lt=w(C),vt=i.get(et).__webglTexture;e.bindTexture(lt,vt),M(lt),e.unbindTexture()}}}let Be=[];function ue(C){if(C.samples>0){if(ut(C)===!1){let E=C.textures,H=C.width,at=C.height,et=s.COLOR_BUFFER_BIT,lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=i.get(C),Q=E.length>1;if(Q)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Pt=i.get(E[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pt,0)}s.blitFramebuffer(0,0,H,at,0,0,H,at,et,s.NEAREST),l===!0&&(Be.length=0,Be.push(s.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Be.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let Pt=i.get(E[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function we(C){return Math.min(n.maxSamples,C.samples)}function ut(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Jt(C,E){let H=C.colorSpace,at=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Wi&&H!==On&&(xe.getTransfer(H)===Te?(at!==mi||et!==xi)&&bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",H)),E}function jt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=it,this.getTextureUnits=B,this.setTextureUnits=I,this.setTexture2D=ht,this.setTexture2DArray=Et,this.setTexture3D=Vt,this.setTextureCube=ct,this.rebindTextures=ge,this.setupRenderTarget=he,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ut,this.dispose=k}function Fg(s,t){function e(i,n=On){let r,a=xe.getTransfer(n);if(i===xi)return s.UNSIGNED_BYTE;if(i===_l)return s.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return s.BYTE;if(i===Th)return s.SHORT;if(i===mr)return s.UNSIGNED_SHORT;if(i===xl)return s.INT;if(i===Ci)return s.UNSIGNED_INT;if(i===ii)return s.FLOAT;if(i===Qe)return s.HALF_FLOAT;if(i===Rh)return s.ALPHA;if(i===Ch)return s.RGB;if(i===mi)return s.RGBA;if(i===dn)return s.DEPTH_COMPONENT;if(i===yn)return s.DEPTH_STENCIL;if(i===Ml)return s.RED;if(i===Sa)return s.RED_INTEGER;if(i===Mn)return s.RG;if(i===Sl)return s.RG_INTEGER;if(i===bl)return s.RGBA_INTEGER;if(i===ba||i===Ea||i===Ta||i===wa)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Tl||i===wl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Aa||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Cl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===kl||i===Wl||i===ql||i===Xl||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Jl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===Ql||i===Ra||i===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ce({vertexShader:zb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends Ni{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new yp,g={},y=e.getContextAttributes(),_=null,M=null,w=[],b=[],x=new tt,S=null,P=null,R=new He;R.viewport=new pe;let L=new He;L.viewport=new pe;let O=[R,L],U=new ul,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=w[Z];return ht===void 0&&(ht=new $s,w[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=w[Z];return ht===void 0&&(ht=new $s,w[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=w[Z];return ht===void 0&&(ht=new $s,w[Z]=ht),ht.getHandSpace()};function $(Z){let ht=b.indexOf(Z.inputSource);if(ht===-1)return;let Et=w[ht];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",j);for(let Z=0;Z<w.length;Z++){let ht=b[Z];ht!==null&&(b[Z]=null,w[Z].disconnect(ht))}z=null,k=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(_),f=null,h=null,d=null,n=null,M=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",V),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Vt=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?yn:dn,Vt=y.stencil?Is:Ci);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Dt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new De(h.textureWidth,h.textureHeight,{format:mi,type:xi,depthTexture:new tn(h.textureWidth,h.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new De(f.framebufferWidth,f.framebufferHeight,{format:mi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ft.setContext(n),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ht=0;ht<Z.removed.length;ht++){let Et=Z.removed[ht],Vt=b.indexOf(Et);Vt>=0&&(b[Vt]=null,w[Vt].disconnect(Et))}for(let ht=0;ht<Z.added.length;ht++){let Et=Z.added[ht],Vt=b.indexOf(Et);if(Vt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=b.length){b.push(Et),Vt=Dt;break}else if(b[Dt]===null){b[Dt]=Et,Vt=Dt;break}if(Vt===-1)break}let ct=w[Vt];ct&&ct.connect(Et)}}function X(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let ht=Z.near,Et=Z.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),U.near=L.near=R.near=ht,U.far=L.far=R.far=Et,(z!==U.near||k!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,k=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Vt=Z.parent,ct=U.cameras;X(U,Vt);for(let Dt=0;Dt<ct.length;Dt++)X(ct[Dt],Vt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),it(Z,U,Vt)};function it(Z,ht,Et){Et===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let B=null;function I(Z,ht){if(u=ht.getViewerPose(c||a),p=ht,u!==null){let Et=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Vt=!1;Et.length!==U.cameras.length&&(U.cameras.length=0,Vt=!0);for(let Lt=0;Lt<Et.length;Lt++){let re=Et[Lt],me=null;if(f!==null)me=f.getViewport(re);else{let mt=d.getViewSubImage(h,re);me=mt.viewport,Lt===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let nt=O[Lt];nt===void 0&&(nt=new He,nt.layers.enable(Lt),nt.viewport=new pe,O[Lt]=nt),nt.matrix.fromArray(re.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(re.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(me.x,me.y,me.width,me.height),Lt===0&&(U.matrix.copy(nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Vt===!0&&U.cameras.push(nt)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Lt=d.getDepthInformation(Et[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,n.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Lt=0;Lt<Et.length;Lt++){let re=Et[Lt].camera;if(re){let me=g[re];me||(me=new ea,g[re]=me);let nt=d.getCameraImage(re);me.sourceTexture=nt}}}}for(let Et=0;Et<w.length;Et++){let Vt=b[Et],ct=w[Et];Vt!==null&&ct!==void 0&&ct.update(Vt,ht,c||a)}B&&B(Z,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Ft=new wg;Ft.setAnimationLoop(I),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}},Vb=new Bt,Og=new ee;Og.set(-1,0,0,0,1,0,0,0,1);function Gb(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ep(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ui&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ui&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Og),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function kb(s,t,e,i){let n={},r={};function a(y,_){let M=_.program;i.uniformBlockBinding(y,M,n[y.id])}function o(y,_){let M=n[y.id];M===void 0&&(p(y),M=l(y),n[y.id]=M,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let _=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=n[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,x=M.length;b<x;b++){let S=M[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)u(S[P],b,P,w);else u(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,_,M,w){if(h(y,_,M,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let R=x[P],L=v(R,!0);d(R,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function h(y,_,M,w){let b=y.value,x=_+"_"+M;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],P=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(P=!0);return P}return f(b,w,x)}function f(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let w=_[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let _=y.uniforms,M=0,w=16;for(let x=0,S=_.length;x<S;x++){let P=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,L=P.length;R<L;R++){let O=P[R],U=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(_[x])||Array.isArray(O.value),k=M;for(let V=0,j=U.length;V<j;V++){let X=U[V],it=v(X,z),B=M%w,I=B%it.boundary,Ft=B+I;M+=I,Ft!==0&&w-Ft<it.storage&&(M+=w-Ft),V===0&&(k=M),M+=it.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let b=M%w;return b>0&&(M+=w-b),y.__size=M,y.__cache={},this}function v(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):bt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function qb(){return zn===null&&(zn=new ei(Wb,16,16,Mn,Qe),zn.name="DFG_LUT",zn.minFilter=le,zn.magFilter=le,zn.wrapS=di,zn.wrapT=di,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var rc=class{constructor(t={}){let{canvas:e=Jf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([bl,Sl,Sa]),g=new Set([xi,Ci,mr,Is,_l,yl]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,U=null,z=null,k=null;this._outputColorSpace=qe;let $=0,V=0,j=null,X=-1,it=null,B=new pe,I=new pe,Ft=null,Z=new pt(0),ht=0,Et=e.width,Vt=e.height,ct=1,Dt=null,Me=null,Lt=new pe(0,0,Et,Vt),re=new pe(0,0,Et,Vt),me=!1,nt=new Pn,mt=new Qr,dt=!1,Ct=!1,xt=new Bt,Xt=new A,kt=new pe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function he(){return j===null?ct:1}let F=i;function Be(T,N){return e.getContext(T,N)}let ue,we,ut,Ie,Jt,jt,C,E,H,at,et,lt,vt,Q,K,gt,Pt,D,J,rt,ot,_t,Tt;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",St,!1),F===null){let N="webgl2";if(F=Be(N,T),F===null)throw Be(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),zt("WebGLRenderer: "+T.message),T}function $t(){ue=new nS(F),ue.init(),ot=new Fg(F,ue),we=new XM(F,ue,t,ot),ut=new Ob(F,ue),we.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),U=F.createFramebuffer(),z=F.createFramebuffer(),k=F.createFramebuffer(),Ie=new aS(F),Jt=new bb,jt=new Bb(F,ue,ut,Jt,we,ot,Ie),C=new iS(R),E=new r_(F),_t=new WM(F,E),H=new sS(F,E,Ie,_t),at=new lS(F,H,E,_t,Ie),D=new oS(F,we,jt),K=new YM(Jt),et=new Sb(R,C,ue,we,_t,K),lt=new Gb(R,Jt),vt=new Tb,Q=new Ib(ue),Pt=new kM(R,C,ut,at,p,l),gt=new Fb(R,at,we),Tt=new kb(F,Ie,we,ut),J=new qM(F,ue,Ie),rt=new rS(F,ue,Ie),Ie.programs=et.programs,R.capabilities=we,R.extensions=ue,R.properties=Jt,R.renderLists=vt,R.shadowMap=gt,R.state=ut,R.info=Ie}v!==xi&&(P=new uS(v,e.width,e.height,o,n,r));let st=new Mp(R,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T===void 0||T===ct||(ct=T,this.setSize(Et,Vt,!1))},this.getSize=function(T){return T.set(Et,Vt)},this.setSize=function(T,N,Y=!0){if(st.isPresenting){bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Vt=N,e.width=Math.floor(T*ct),e.height=Math.floor(N*ct),Y===!0&&(e.style.width=T+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Et*ct,Vt*ct).floor()},this.setDrawingBufferSize=function(T,N,Y){Et=T,Vt=N,ct=Y,e.width=Math.floor(T*Y),e.height=Math.floor(N*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(v===xi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,N,Y,G){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,N,Y,G),ut.viewport(B.copy(Lt).multiplyScalar(he()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,N,Y,G){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,N,Y,G),ut.scissor(I.copy(re).multiplyScalar(he()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){ut.setScissorTest(me=T)},this.setOpaqueSort=function(T){Dt=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Y=!0){let G=0;if(T){let W=!1;if(j!==null){let yt=j.texture.format;W=m.has(yt)}if(W){let yt=j.texture.type,Nt=g.has(yt),Mt=Pt.getClearColor(),Rt=Pt.getClearAlpha(),Yt=Mt.r,te=Mt.g,_e=Mt.b;Nt?(y[0]=Yt,y[1]=te,y[2]=_e,y[3]=Rt,F.clearBufferuiv(F.COLOR,0,y)):(_[0]=Yt,_[1]=te,_[2]=_e,_[3]=Rt,F.clearBufferiv(F.COLOR,0,_))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Pt.dispose(),vt.dispose(),Q.dispose(),jt.dispose(),Jt.dispose(),C.dispose(),at.dispose(),H.dispose(),_t.dispose(),Tt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",It),st.removeEventListener("sessionend",qt),de.stop()};function ie(T){T.preventDefault(),Zr("WebGLRenderer: Context Lost."),L=!0}function Ot(){Zr("WebGLRenderer: Context Restored."),L=!1;let T=Ie.autoReset,N=gt.enabled,Y=gt.autoUpdate,G=gt.needsUpdate,W=gt.type;$t(),Ie.autoReset=T,gt.enabled=N,gt.autoUpdate=Y,gt.needsUpdate=G,gt.type=W}function St(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){let N=T.target;N.removeEventListener("dispose",ae),ze(N)}function ze(T){Pi(T),Jt.remove(T)}function Pi(T){let N=Jt.get(T).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Y,G,W,yt){N===null&&(N=Kt);let Nt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=cc(T,N,Y,G,W);ut.setMaterial(G,Nt);let Rt=Y.index,Yt=1;if(G.wireframe===!0){if(Rt=H.getWireframeAttribute(Y),Rt===void 0)return;Yt=2}let te=Y.drawRange,_e=Y.attributes.position,Gt=te.start*Yt,ve=(te.start+te.count)*Yt;yt!==null&&(Gt=Math.max(Gt,yt.start*Yt),ve=Math.min(ve,(yt.start+yt.count)*Yt)),Rt!==null?(Gt=Math.max(Gt,0),ve=Math.min(ve,Rt.count)):_e!=null&&(Gt=Math.max(Gt,0),ve=Math.min(ve,_e.count));let ke=ve-Gt;if(ke<0||ke===1/0)return;_t.setup(W,G,Mt,Y,Rt);let Le,Pe=J;if(Rt!==null&&(Le=E.get(Rt),Pe=rt,Pe.setIndex(Le)),W.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*he()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(W.isLine){let _i=G.linewidth;_i===void 0&&(_i=1),ut.setLineWidth(_i*he()),W.isLineSegments?Pe.setMode(F.LINES):W.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else W.isPoints?Pe.setMode(F.POINTS):W.isSprite&&Pe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let _i=W._multiDrawStarts,Ut=W._multiDrawCounts,Ti=W._multiDrawCount,Ee=Rt?E.get(Rt).bytesPerElement:1,Ls=Jt.get(G).currentProgram.getUniforms();for(let yi=0;yi<Ti;yi++)Ls.setValue(F,"_gl_DrawID",yi),Pe.render(_i[yi]/Ee,Ut[yi])}else if(W.isInstancedMesh)Pe.renderInstances(Gt,ke,W.count);else if(Y.isInstancedBufferGeometry){let _i=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,_i);Pe.renderInstances(Gt,ke,Ut)}else Pe.render(Gt,ke)};function Ba(T,N,Y,G){O!==null&&T.isNodeMaterial&&O.setObject(G,T),dt===!0&&K.setState(T,Y,!1),T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=ui,T.needsUpdate=!0,Ji(T,N,G),T.side=ns,T.needsUpdate=!0,Ji(T,N,G),T.side=Ze):Ji(T,N,G)}this.compile=function(T,N,Y=null){Y===null&&(Y=T),O!==null&&O.renderStart(T,N,Y),b=Q.get(Y),b.init(N),S.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Ct=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Ct),dt===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&gt.render(b.state.shadowsArray,Y,N);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let Mt=yt[Nt];Ba(Mt,Y,N,W),G.add(Mt)}else Ba(yt,Y,N,W),G.add(yt)}),b=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(T,N,Y=null){let G=this.compile(T,N,Y);return new Promise(W=>{function yt(){if(G.forEach(function(Nt){let Rt=Jt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(Nt)}),G.size===0){W(T);return}setTimeout(yt,10)}ue.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let q=null;function ft(T){q&&q(T)}function It(){de.stop()}function qt(){de.start()}let de=new wg;de.setAnimationLoop(ft),typeof self!="undefined"&&de.setContext(self),this.setAnimationLoop=function(T){q=T,st.setAnimationLoop(T),T===null?de.stop():de.start()},st.addEventListener("sessionstart",It),st.addEventListener("sessionend",qt),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,N);let Y=st.enabled===!0&&st.isPresenting===!0,G=P!==null&&(j===null||Y)&&P.begin(R,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,j),b=Q.get(T,S.length),b.init(N),b.state.textureUnits=jt.getTextureUnits(),S.push(b),xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?mt.setFromArrayCamera(N):nt.setFromProjectionMatrix(xt,Di,N.reversedDepth),Ct=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Ct),w=vt.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&ne(Nt,N,-1/0,R.sortObjects)}ne(T,N,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Dt,Me),ge=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ge&&Pt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),dt===!0&&K.beginShadows();let W=b.state.shadowsArray;if(gt.render(W,T,N),dt===!0&&K.endShadows(),(G&&P.hasRenderPass())===!1){let Nt=w.opaque,Mt=w.transmissive;if(b.setupLights(),N.isArrayCamera){let Rt=N.cameras;if(Mt.length>0)for(let Yt=0,te=Rt.length;Yt<te;Yt++){let _e=Rt[Yt];fe(Nt,Mt,T,_e)}ge&&Pt.render(T);for(let Yt=0,te=Rt.length;Yt<te;Yt++){let _e=Rt[Yt];be(w,T,_e,_e.viewport)}}else Mt.length>0&&fe(Nt,Mt,T,N),ge&&Pt.render(T),be(w,T,N)}j!==null&&V===0&&(jt.updateMultisampleRenderTarget(j),jt.updateRenderTargetMipmap(j)),G&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),_t.resetDefaultState(),X=-1,it=null,S.pop(),S.length>0?(b=S[S.length-1],jt.setTextureUnits(b.state.textureUnits),dt===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function ne(T,N,Y,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Nt=N.isArrayCamera?mt:nt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){G&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let Mt=at.update(T),Rt=T.material;Rt.visible&&w.push(T,Mt,Rt,Y,kt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=N.isArrayCamera?mt:nt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let Mt=at.update(T),Rt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){let Yt=Mt.groups;for(let te=0,_e=Yt.length;te<_e;te++){let Gt=Yt[te],ve=Rt[Gt.materialIndex];ve&&ve.visible&&w.push(T,Mt,ve,Y,kt.z,Gt,N)}}else Rt.visible&&w.push(T,Mt,Rt,Y,kt.z,null,N)}}}let yt=T.children;for(let Nt=0,Mt=yt.length;Nt<Mt;Nt++)ne(yt[Nt],N,Y,G)}function be(T,N,Y,G){let{opaque:W,transmissive:yt,transparent:Nt}=T;b.setupLightsView(Y),dt===!0&&K.setGlobalState(R.clippingPlanes,Y),G&&ut.viewport(B.copy(G)),W.length>0&&hi(W,N,Y),yt.length>0&&hi(yt,N,Y),Nt.length>0&&hi(Nt,N,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function fe(T,N,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Gt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new De(1,1,{generateMipmaps:!0,type:Gt?Qe:xi,minFilter:Bi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let yt=b.state.transmissionRenderTarget[G.id],Nt=G.viewport||B;yt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Yt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),ht=R.getClearAlpha(),ht<1&&R.setClearColor(16777215,.5),R.clear(),ge&&Pt.render(Y);let te=R.toneMapping;R.toneMapping=_n;let _e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),dt===!0&&K.setGlobalState(R.clippingPlanes,G),hi(T,Y,G),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ve=0,ke=N.length;ve<ke;ve++){let Le=N[ve],{object:Pe,geometry:_i,material:Ut,group:Ti}=Le;if(Ut.side===Ze&&Pe.layers.test(G.layers)){let Ee=Ut.side;Ut.side=ui,Ut.needsUpdate=!0,Hi(Pe,Y,G,_i,Ut,Ti),Ut.side=Ee,Ut.needsUpdate=!0,Gt=!0}}Gt===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,Rt,Yt),R.setClearColor(Z,ht),_e!==void 0&&(G.viewport=_e),R.toneMapping=te}function hi(T,N,Y){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,yt=T.length;W<yt;W++){let Nt=T[W],{object:Mt,geometry:Rt,group:Yt}=Nt,te=Nt.material;te.allowOverride===!0&&G!==null&&(te=G),Mt.layers.test(Y.layers)&&Hi(Mt,N,Y,Rt,te,Yt)}}function Hi(T,N,Y,G,W,yt){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(R,N,Y,G,W,yt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,N,Y,G,T,yt),W.transparent===!0&&W.side===Ze&&W.forceSinglePass===!1?(W.side=ui,W.needsUpdate=!0,R.renderBufferDirect(Y,N,G,W,T,yt),W.side=ns,W.needsUpdate=!0,R.renderBufferDirect(Y,N,G,W,T,yt),W.side=Ze):R.renderBufferDirect(Y,N,G,W,T,yt),T.onAfterRender(R,N,Y,G,W,yt)}function Zi(T){let N=0;for(let Y of T)Y.texture!==null&&N++;return N}function Ji(T,N,Y){N.isScene!==!0&&(N=Kt);let G=Jt.get(T),W=b.state.lights,yt=b.state.shadowsArray,Nt=W.state.version,Mt=et.getParameters(T,W.state,yt,N,Y,b.state.lightProbeGridArray),Rt=et.getProgramCacheKey(Mt),Yt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,te),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",ae),Yt=new Map,G.programs=Yt,G.programVariants=new Map);let _e=Yt.get(Rt);if(_e!==void 0){if(G.currentProgram===_e&&G.lightsStateVersion===Nt)return Hn(T,Mt),_e}else Mt.uniforms=et.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Y,Mt),T.onBeforeCompile(Mt,R),_e=et.acquireProgram(Mt,Rt),Yt.set(Rt,_e),G.uniforms=Mt.uniforms;let Gt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=K.uniform),Hn(T,Mt),G.needsLights=Ha(T),G.lightsStateVersion=Nt,G.needsLights&&(Gt.ambientLightColor.value=W.state.ambient,Gt.sunLights.value=W.state.sun,Gt.sunLightShadows.value=W.state.sunShadow,Gt.directionalLights.value=W.state.directional,Gt.directionalLightShadows.value=W.state.directionalShadow,Gt.spotLights.value=W.state.spot,Gt.spotLightShadows.value=W.state.spotShadow,Gt.rectAreaLights.value=W.state.rectArea,Gt.ltc_1.value=W.state.rectAreaLTC1,Gt.ltc_2.value=W.state.rectAreaLTC2,Gt.pointLights.value=W.state.point,Gt.pointLightShadows.value=W.state.pointShadow,Gt.hemisphereLights.value=W.state.hemi,Gt.sunShadowMatrix.value=W.state.sunShadowMatrix,Gt.sunShadowCascade.value=W.state.sunShadowCascade,Gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Gt.spotLightMatrix.value=W.state.spotLightMatrix,Gt.spotLightMap.value=W.state.spotLightMap,Gt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Zi(b.state.lightProbeGridArray),G.currentProgram=_e,G.uniformsList=null,_e}function os(T,N,Y,G,W){let yt=Jt.get(T),Nt=yt.currentProgram.id+","+G+","+W,Mt=yt.programVariants.get(Nt);return Mt===void 0?(Mt=Ji(T,N,Y),yt.programVariants.set(Nt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=W),Mt}function za(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Ca.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Hn(T,N){let Y=Jt.get(T);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function cc(T,N,Y,G,W){N.isScene!==!0&&(N=Kt),jt.resetTextureUnits();let yt=N.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,Mt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xe.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Yt=C.get(G.envMap||Nt,Rt),te=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,_e=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Gt=!!Y.morphAttributes.position,ve=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Le=_n;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=R.toneMapping);let Pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_i=Pe!==void 0?Pe.length:0,Ut=Jt.get(G),Ti=b.state.lights;if(dt===!0&&(Ct===!0||T!==it)){let Ne=T===it&&G.id===X;K.setState(G,T,Ne)}let Ee=!1,Ls=!1;G.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ti.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Yt||G.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==te||Ut.vertexTangents!==_e||Ut.morphTargets!==Gt||Ut.morphNormals!==ve||Ut.morphColors!==ke||Ut.morphTargetsCount!==_i||Ut.numLightProbeGrids!==Zi(b.state.lightProbeGridArray)?Ee=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Le)&&(Ls=!0):(Ee=!0,Ut.__version=G.version);let yi=Ut.currentProgram;(Ee===!0||Ls===!0)&&(yi=Ls===!0?os(G,N,W,Mt,Le):Ji(G,N,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,yi,Ut));let uc=!1,ls=!1,Ds=!1,Se=yi.getUniforms(),oi=Ut.uniforms;if(ut.useProgram(yi.program)&&(uc=!0,ls=!0,Ds=!0),G.id!==X&&(X=G.id,ls=!0),uc||it!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",T.projectionMatrix),Se.setValue(F,"viewMatrix",T.matrixWorldInverse);let je=Se.map.cameraPosition;je!==void 0&&je.setValue(F,Xt.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Se.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),it!==T&&(it=T,ls=!0,Ds=!0)}if(Ut.needsLights&&(Ti.state.sunShadowMap.length>0&&Se.setValue(F,"sunShadowMap",Ti.state.sunShadowMap,jt),Ti.state.directionalShadowMap.length>0&&Se.setValue(F,"directionalShadowMap",Ti.state.directionalShadowMap,jt),Ti.state.spotShadowMap.length>0&&Se.setValue(F,"spotShadowMap",Ti.state.spotShadowMap,jt),Ti.state.pointShadowMap.length>0&&Se.setValue(F,"pointShadowMap",Ti.state.pointShadowMap,jt)),W.isSkinnedMesh){Se.setOptional(F,W,"bindMatrix"),Se.setOptional(F,W,"bindMatrixInverse");let Ne=W.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Se.setValue(F,"boneTexture",Ne.boneTexture,jt))}W.isBatchedMesh&&(Se.setOptional(F,W,"batchingTexture"),Se.setValue(F,"batchingTexture",W._matricesTexture,jt),Se.setOptional(F,W,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",W._indirectTexture,jt),Se.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",W._colorsTexture,jt));let rn=Y.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&D.update(W,Y,yi),(ls||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,Se.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(oi.envMapIntensity.value=N.environmentIntensity),oi.dfgLUT!==void 0&&(oi.dfgLUT.value=qb()),ls){if(Se.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&pd(oi,Ds),yt&&G.fog===!0&&lt.refreshFogUniforms(oi,yt),lt.refreshMaterialUniforms(oi,G,ct,Vt,b.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ne=M,je=0;for(let Tn of b.state.lightProbeGridArray)Tn.texture!==null&&(Ne.textures[je]=Tn.texture,Ne.min[je]=Tn.boundingBox.min,Ne.max[je]=Tn.boundingBox.max,Ne.resolution[je]=Tn.resolution,Ne.intensity[je]=Tn.intensity,je++);for(let Tn in Ne)Ne[Tn].length=je;oi.probesSH.value=Ne.textures,oi.probesMin.value=Ne.min,oi.probesMax.value=Ne.max,oi.probesResolution.value=Ne.resolution,oi.probesIntensity.value=Ne.intensity}Ca.upload(F,za(Ut),oi,jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ca.upload(F,za(Ut),oi,jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Se.setValue(F,"center",W.center),Se.setValue(F,"modelViewMatrix",W.modelViewMatrix),Se.setValue(F,"normalMatrix",W.normalMatrix),Se.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ne=G.uniformsGroups;for(let je=0,Tn=Ne.length;je<Tn;je++){let Pp=Ne[je];Tt.update(Pp,yi),Tt.bind(Pp,yi)}}return yi}function pd(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Ha(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,N,Y){let G=Jt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Jt.get(T.texture).__webglTexture=N,Jt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let Y=Jt.get(T);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Y=0){j=T,$=N,V=Y;let G=null,W=!1,yt=!1;if(T){let Mt=Jt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),B.copy(T.viewport),I.copy(T.scissor),Ft=T.scissorTest,ut.viewport(B),ut.scissor(I),ut.setScissorTest(Ft),X=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)jt.rebindTextures(T,Jt.get(T.texture).__webglTexture,Jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let te=T.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&Jt.has(te)&&(T.width!==te.image.width||T.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Yt=Jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?G=Yt[N][Y]:G=Yt[N],W=!0):T.samples>0&&jt.useMultisampledRTT(T)===!1?G=Jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?G=Yt[Y]:G=Yt,B.copy(T.viewport),I.copy(T.scissor),Ft=T.scissorTest}else B.copy(Lt).multiplyScalar(ct).round(),I.copy(re).multiplyScalar(ct).round(),Ft=me;if(Y!==0&&(G=U),ut.bindFramebuffer(F.FRAMEBUFFER,G)&&ut.drawBuffers(T,G),ut.viewport(B),ut.scissor(I),ut.setScissorTest(Ft),W){let Mt=Jt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,Y)}else if(yt){let Mt=N;for(let Rt=0;Rt<T.textures.length;Rt++){let Yt=Jt.get(T.textures[Rt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Rt,Yt.__webglTexture,Y,Mt)}}else if(T!==null&&Y!==0){let Mt=Jt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,Y)}X=-1};function Fe(T){let N=Jt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=we.textureFormatReadable(T.format),N.__typeReadable=we.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Y,G,W,yt,Nt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Yt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);try{let te=T.textures[Mt],_e=te.format,Gt=te.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ve=Fe(te);if(ve.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&Y>=0&&Y<=T.height-W&&F.readPixels(N,Y,G,W,ot.convert(_e),ot.convert(Gt),yt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,N,Y,G,W,yt,Nt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(N>=0&&N<=T.width-G&&Y>=0&&Y<=T.height-W){let Yt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);let te=T.textures[Mt],_e=te.format,Gt=te.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let ve=Fe(te);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(N,Y,G,W,ot.convert(_e),ot.convert(Gt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,Yt);let Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Y0(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ke),F.deleteSync(Le),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(T.image.width*G),yt=Math.floor(T.image.height*G),Nt=N!==null?N.x:0,Mt=N!==null?N.y:0;jt.setTexture2D(T,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Nt,Mt,W,yt),ut.unbindTexture()},this.copyTextureToTexture=function(T,N,Y=null,G=null,W=0,yt=0){let Nt,Mt,Rt,Yt,te,_e,Gt,ve,ke,Le=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(Y!==null)Nt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,te=Y.min.y,_e=Y.isBox3?Y.min.z:0;else{let Se=Math.pow(2,-W);Nt=Math.floor(T.width*Se),Mt=Math.floor(T.height*Se),T.isDataArrayTexture?Rt=Le.depth:T.isData3DTexture?Rt=Math.floor(Le.depth*Se):Rt=1,Yt=0,te=0,_e=0}G!==null?(Gt=G.x,ve=G.y,ke=G.z):(Gt=0,ve=0,ke=0);let Pe=ot.convert(N.format),_i=ot.convert(N.type),Ut;N.isData3DTexture?(jt.setTexture3D(N,0),Ut=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(jt.setTexture2DArray(N,0),Ut=F.TEXTURE_2D_ARRAY):(jt.setTexture2D(N,0),Ut=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Ti=ut.getParameter(F.UNPACK_ROW_LENGTH),Ee=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),Ls=ut.getParameter(F.UNPACK_SKIP_PIXELS),yi=ut.getParameter(F.UNPACK_SKIP_ROWS),uc=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Le.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,te),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,_e);let ls=T.isDataArrayTexture||T.isData3DTexture,Ds=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let Se=Jt.get(T),oi=Jt.get(N),rn=Jt.get(Se.__renderTarget),Ne=Jt.get(oi.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,rn.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<Rt;je++)ls&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(T).__webglTexture,W,_e+je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(N).__webglTexture,yt,ke+je)),F.blitFramebuffer(Yt,te,Yt+Nt,te+Mt,Gt,ve,Gt+Nt,ve+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Jt.has(T)){let Se=Jt.get(T),oi=Jt.get(N);ut.bindFramebuffer(F.READ_FRAMEBUFFER,z),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let rn=0;rn<Rt;rn++)ls?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.__webglTexture,W,_e+rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,W),Ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oi.__webglTexture,yt,ke+rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,oi.__webglTexture,yt),W!==0?F.blitFramebuffer(Yt,te,Yt+Nt,te+Mt,Gt,ve,Gt+Nt,ve+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):Ds?F.copyTexSubImage3D(Ut,yt,Gt,ve,ke+rn,Yt,te,Nt,Mt):F.copyTexSubImage2D(Ut,yt,Gt,ve,Yt,te,Nt,Mt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ds?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ut,yt,Gt,ve,ke,Nt,Mt,Rt,Pe,_i,Le.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,yt,Gt,ve,ke,Le.width,Le.height,Rt,Pe,Le.data):F.texSubImage3D(Ut,yt,Gt,ve,ke,Nt,Mt,Rt,Pe,_i,Le):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Gt,ve,Nt,Mt,Pe,_i,Le.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Gt,ve,Le.width,Le.height,Pe,Le.data):F.texSubImage2D(F.TEXTURE_2D,yt,Gt,ve,Nt,Mt,Pe,_i,Le);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Ti),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Ls),ut.pixelStorei(F.UNPACK_SKIP_ROWS,yi),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,uc),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),ut.unbindTexture()},this.initRenderTarget=function(T){Jt.get(T).__webglFramebuffer===void 0&&jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?jt.setTextureCube(T,0):T.isData3DTexture?jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?jt.setTexture2DArray(T,0):jt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){$=0,V=0,j=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Xb="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Yb=1/48,Wh=(s,t,e={})=>new ce(oe({vertexShader:Xb,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1},e)),qh=class{constructor(t){this.R=t;let e=t.getContext();this.pronta=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.scena=new Fi,this.cam=new vn,this.quadro=new Zt(new ci(2,2)),this.quadro.frustumCulled=!1,this.scena.add(this.quadro),this.vp=new Bt,this.vpP=new Bt,this.pos=new A,this.dir=new A,this.posP=new A,this.dirP=new A(0,0,-1),this.mondo=new A,this.mondoP=new A,this.nuova=!0,this.tempo=0,this.forza=1,this.scia=Wh(`
      varying vec2 vU; uniform sampler2D uT, uZ; uniform mat4 uInv, uPrima; uniform vec3 uSposta; uniform float uPosa, uTerraY, uSeme; uniform vec2 uLungo, uPiani;
      float metri(float z){ return uPiani.x * uPiani.y / (uPiani.y - z * (uPiani.y - uPiani.x)); }
      float caso(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      void main(){
        float z = texture2D(uZ, vU).r; vec4 w = uInv * vec4(vec3(vU, z) * 2.0 - 1.0, 1.0); vec3 p = w.xyz / w.w;
        // scatola attorno all'aereo: l\xEC il mondo che scorre non conta, conta solo il movimento della cinepresa
        bool aereo = abs(p.x) < 18.6 && abs(p.z) < 22.0 && p.y < 9.0 && p.y > max(-9.0, uTerraY + 0.16);
        vec4 q = uPrima * vec4(p + (aereo ? vec3(0.0) : uSposta), 1.0);
        vec2 v = q.w > 0.0 ? (vU - (q.xy / q.w * 0.5 + 0.5)) * uPosa : vec2(0.0);
        float l = length(v * uLungo); v *= min(1.0, 0.055 * uLungo.y / max(l, 1e-4)); vec3 c = texture2D(uT, vU).rgb;
        if (l < 0.7) { gl_FragColor = vec4(c, 1.0); return; }
        float d = metri(z), g = caso(gl_FragCoord.xy + uSeme * 5.588238) - 0.5, tot = 1.0;
        for (int i = 0; i < CAMPIONI; i++) {
          vec2 u = vU + v * ((float(i) + 0.5 + g) / float(CAMPIONI) - 0.5); float dd = metri(texture2D(uZ, u).r);
          float k = (aereo ? step(dd, d * 1.25) : step(d * 0.6, dd)) * step(abs(u.x - 0.5), 0.5) * step(abs(u.y - 0.5), 0.5);   // lo sfondo non si tira dietro i pezzi dell'aereo
          c += min(texture2D(uT, u).rgb, vec3(40.0)) * k; tot += k;
        }
        gl_FragColor = vec4(c / tot, 1.0);
      }`,{uT:{value:null},uZ:{value:null},uInv:{value:new Bt},uPrima:{value:new Bt},uSposta:{value:new A},uPosa:{value:1},uTerraY:{value:-1e4},uSeme:{value:0},uLungo:{value:new tt},uPiani:{value:new tt}},{defines:{CAMPIONI:9}}),this.giu=Wh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uPrimo, uEsp;
      vec3 t(float x, float y){ vec3 c = min(texture2D(uT, vU + vec2(x, y) * uP).rgb, vec3(60.0)); return c; }
      vec4 m(vec3 a, vec3 b, vec3 c, vec3 d, float k){ vec3 o = (a + b + c + d) * 0.25; float w = k * mix(1.0, 1.0 / (1.0 + max(o.r, max(o.g, o.b)) * uEsp), uPrimo); return vec4(o * w, w); }
      void main(){
        vec3 a=t(-2.,2.),b=t(0.,2.),c=t(2.,2.),d=t(-2.,0.),e=t(0.,0.),f=t(2.,0.),g=t(-2.,-2.),h=t(0.,-2.),i=t(2.,-2.),j=t(-1.,1.),k=t(1.,1.),l=t(-1.,-1.),n=t(1.,-1.);
        vec4 s = m(j,k,l,n,0.5) + m(a,b,d,e,0.125) + m(b,c,e,f,0.125) + m(d,e,g,h,0.125) + m(e,f,h,i,0.125); vec3 o = s.rgb / s.a;
        float y = max(o.r, max(o.g, o.b)) * uEsp; if (uPrimo > 0.5) o *= smoothstep(1.1, 3.2, y);
        gl_FragColor = vec4(max(o, 0.0), 1.0);
      }`,{uT:{value:null},uP:{value:new tt},uPrimo:{value:0},uEsp:{value:1}}),this.su=Wh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uK;
      void main(){ vec3 c = texture2D(uT, vU).rgb * 4.0;
        c += (texture2D(uT, vU + vec2(uP.x, 0.)).rgb + texture2D(uT, vU - vec2(uP.x, 0.)).rgb + texture2D(uT, vU + vec2(0., uP.y)).rgb + texture2D(uT, vU - vec2(0., uP.y)).rgb) * 2.0;
        c += texture2D(uT, vU + uP).rgb + texture2D(uT, vU - uP).rgb + texture2D(uT, vU + uP * vec2(1., -1.)).rgb + texture2D(uT, vU + uP * vec2(-1., 1.)).rgb;
        gl_FragColor = vec4(c / 16.0 * uK, 1.0); }`,{uT:{value:null},uP:{value:new tt},uK:{value:1}},{blending:ss,blendSrc:xn,blendDst:xn,blendEquation:Nn,transparent:!0}),this.stampa=Wh(`
      varying vec2 vU; uniform sampler2D uT, uB, uL; uniform vec2 uLungo; uniform float uAsp, uSeme, uGrana, uBagliore;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 r = vU - 0.5; float r2 = dot(r * vec2(uAsp, 1.0), r * vec2(uAsp, 1.0));
        vec2 a = r * r2 * 1.1 / uLungo.y;                                   // frangia di colore: solo agli angoli, sotto il pixel
        vec3 c = vec3(texture2D(uT, vU + a).r, texture2D(uT, vU).g, texture2D(uT, vU - a).b);
        vec3 b = texture2D(uB, vU).rgb, lar = texture2D(uL, vU).rgb;
        c += b * uBagliore + lar * vec3(1.0, 0.62, 0.38) * uBagliore * 0.35;
        // riflessi interni delle lenti: la luce forte torna, debole, dal lato opposto
        vec2 f = 0.5 - r; vec3 g = texture2D(uL, 0.5 + (f - 0.5) * 0.62).rgb * vec3(0.5, 0.9, 0.75) + texture2D(uL, 0.5 + (f - 0.5) * 1.55).rgb * vec3(0.9, 0.55, 0.35); c += g * 0.018 * smoothstep(0.75, 0.1, length(r));
        c *= 1.0 / pow(1.0 + r2 * 0.17, 2.0);                               // caduta di luce naturale (coseno alla quarta)
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float y = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114)), n = h(gl_FragCoord.xy + uSeme * 61.7) + h(gl_FragCoord.xy * 1.37 + uSeme * 17.3) - 1.0;
        gl_FragColor.rgb += n * uGrana * (0.35 + 2.6 * y * (1.0 - y));       // spezza anche le bande nel cielo
      }`,{uT:{value:null},uB:{value:null},uL:{value:null},uLungo:{value:new tt},uAsp:{value:1.78},uSeme:{value:0},uGrana:{value:.013},uBagliore:{value:.085}},{toneMapped:!0})}misura(t,e,i){if(!this.pronta)return;let n=i==="alto",r=t+"x"+e+i;if(r===this.chiave)return;this.chiave=r,this.libera(),this.w=t,this.h=e,this.nuova=!0;let a={type:Qe,depthBuffer:!1,minFilter:le,magFilter:le,generateMipmaps:!1},o=new tn(t,e,Ci);o.minFilter=o.magFilter=Ce,this.A=new De(t,e,Ue(oe({},a),{depthBuffer:!0,depthTexture:o,samples:4})),this.B=new De(t,e,a),this.P=[];let l=t,c=e;for(let d=0;d<(n?6:5);d++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),this.P.push(new De(l,c,a));let u=n?13:8;this.scia.defines.CAMPIONI!==u&&(this.scia.defines.CAMPIONI=u,this.scia.needsUpdate=!0)}passa(t,e){this.quadro.material=t,this.R.setRenderTarget(e),this.R.render(this.scena,this.cam)}disegna(t,e,i,n,r,a){let o=this.R,l=o.autoClear;e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.mondo.set(i,n,r),this.pos.setFromMatrixPosition(e.matrixWorld),e.getWorldDirection(this.dir),o.setRenderTarget(this.A),o.clear(),o.render(t,e);let c=this.nuova||a<=0||this.pos.distanceTo(this.posP)>6+60*a||this.dir.dot(this.dirP)<.985||this.mondo.distanceTo(this.mondoP)>400*a+2,u=this.scia.uniforms,d=this.A;o.autoClear=!1,!c&&this.forza>0&&(u.uT.value=this.A.texture,u.uZ.value=this.A.depthTexture,u.uInv.value.copy(this.vp).invert(),u.uPrima.value.copy(this.vpP),u.uSposta.value.subVectors(this.mondo,this.mondoP),u.uPosa.value=this.forza*Yb/a,u.uTerraY.value=n<12?-n:-1e4,u.uSeme.value=this.tempo%64,u.uLungo.value.set(this.w,this.h),u.uPiani.value.set(e.near,e.far),this.passa(this.scia,this.B),d=this.B),this.vpP.copy(this.vp),this.posP.copy(this.pos),this.dirP.copy(this.dir),this.mondoP.copy(this.mondo),this.nuova=!1,this.tempo++;let h=this.giu.uniforms,f=this.su.uniforms,p=this.P,v=p.length;h.uEsp.value=o.toneMappingExposure;for(let g=0;g<v;g++){let y=g?p[g-1]:d;h.uT.value=y.texture,h.uP.value.set(1/y.width,1/y.height),h.uPrimo.value=g?0:1,this.passa(this.giu,p[g])}for(let g=v-1;g>0;g--)f.uT.value=p[g].texture,f.uP.value.set(1/p[g].width,1/p[g].height),f.uK.value=.9,this.passa(this.su,p[g-1]);let m=this.stampa.uniforms;m.uT.value=d.texture,m.uB.value=p[0].texture,m.uL.value=p[3].texture,m.uLungo.value.set(this.w,this.h),m.uAsp.value=this.w/this.h,m.uSeme.value=this.tempo%97,this.passa(this.stampa,null),o.autoClear=l}libera(){for(let t of[this.A,this.B,...this.P||[]])t&&(t.depthTexture&&t.depthTexture.dispose(),t.dispose());this.A=this.B=null,this.P=[]}elimina(){this.libera();for(let t of[this.scia,this.giu,this.su,this.stampa])t.dispose();this.quadro.geometry.dispose()}};var Xh=[{nome:"mattino",bagnato:.22,tinta:{alza:[0,.002,.006],gamma:[1,1,1.01],guadagna:[1.02,1.01,1],satura:1.06},sole:[27,-118],forza:20,torbido:.9,esposizione:.33,terra:"costa",tessera:15e3,rilievo:760,livelloMare:.2,mare:[.006,.04,.062],neb:[17e-6,25e-6,36e-6],cirri:.55,nubi:{n:1,coperta:.42,tinta:1},mareNubi:0},{nome:"pomeriggio",bagnato:.1,tinta:{alza:[.004,.002,0],gamma:[1.01,1,.98],guadagna:[1.03,1,.96],satura:1.04},sole:[36,-66],forza:20,torbido:1.9,esposizione:.31,terra:"campi",tessera:11e3,rilievo:420,livelloMare:-1,mare:[.02,.05,.05],neb:[26e-6,32e-6,42e-6],cirri:.3,nubi:{n:1,coperta:.55,tinta:1},mareNubi:0},{nome:"tramonto",bagnato:.2,tinta:{alza:[.002,0,.012],gamma:[1,.99,1.02],guadagna:[1.04,.99,.95],satura:1.05},sole:[3.2,-27],forza:20,torbido:1.5,esposizione:.62,tinte:[[1.25,.86,.62],[1.02,.86,1.02],[.72,.92,1.3]],terra:"alpi",tessera:19e3,rilievo:3300,livelloMare:-1,mare:[.01,.03,.05],neb:[17e-6,21e-6,27e-6],cirri:.9,nubi:{n:.55,coperta:.4,tinta:1},mareNubi:2450,condensa:1},{nome:"temporale",bagnato:1,tinta:{alza:[0,.003,.008],gamma:[.97,1,1.04],guadagna:[.97,1,1.04],satura:.92},sole:[34,-104],forza:.55,torbido:3,esposizione:2.3,notte:1,terra:"citta",tessera:13e3,rilievo:180,livelloMare:.1,mare:[.002,.005,.009],neb:[42e-6,44e-6,48e-6],cirri:.5,nubi:{n:1,coperta:.75,tinta:.5},mareNubi:0,pioggia:1},{nome:"alba",bagnato:.75,tinta:{alza:[.006,.002,.01],gamma:[1.02,1,1.01],guadagna:[1.03,1,.99],satura:1.02},sole:[8,34],forza:20,torbido:1.3,esposizione:.56,tinte:[[1.22,.84,.74],[1.04,.9,1.06],[.78,.96,1.24]],terra:"campi",tessera:13e3,rilievo:260,livelloMare:-1,mare:[.01,.03,.05],cime:1,neb:[29e-6,33e-6,39e-6],cirri:1,nubi:{n:.35,coperta:.3,tinta:1},mareNubi:190,densaNubi:.62}];var Xi=96,bn=64,Na=636e4,Zh=644e4,Yh=[5802e-9,13558e-9,331e-7],Bg=[65e-8,1881e-9,85e-9],ac=40,as=64;function Zb(s){let t=new Float32Array(ac*as*3);for(let e=0;e<ac;e++)for(let i=0;i<as;i++){let n=50+79e3*Math.pow(e/(ac-1),2),r=-.18+1.18*i/(as-1),a=Na+n,o=a*a*(r*r-1)+Zh*Zh,l=-a*r+Math.sqrt(Math.max(0,o)),c=40,u=(e*as+i)*3;if(r<0&&a*a*(r*r-1)+Na*Na>0){t[u]=t[u+1]=t[u+2]=0;continue}let d=0,h=0,f=0;for(let v=0;v<c;v++){let m=l*(v+.5)/c,g=Math.sqrt(a*a+m*m+2*a*m*r)-Na;d+=Math.exp(-g/8e3),h+=Math.exp(-g/1200),f+=Math.max(0,1-Math.abs(g-25e3)/15e3)}let p=l/c;for(let v=0;v<3;v++)t[u+v]=Math.exp(-(d*Yh[v]+h*444e-8*s+f*Bg[v])*p)}return t}function Da(s,t,e,i){let n=Math.sqrt(Math.min(1,Math.max(0,(t-50)/79e3)))*(ac-1),r=Math.min(1,Math.max(0,(e+.18)/1.18))*(as-1),a=Math.min(ac-2,n|0),o=Math.min(as-2,r|0),l=n-a,c=r-o,u=(a*as+o)*3+i;return(s[u]*(1-c)+s[u+3]*c)*(1-l)+(s[u+as*3]*(1-c)+s[u+as*3+3]*c)*l}function zg(s){let[t,e]=[s.sole[0]*Math.PI/180,s.sole[1]*Math.PI/180],i=new A(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),n=Zb(s.torbido),r=4e-6*s.torbido,a=.78,o=new Float32Array(Xi*bn*3),l=1500,c=Math.sin(t),u=Math.cos(t),d=s.notte||0;for(let g=0;g<bn;g++){let y=Math.pow(g/(bn-1),2)*Math.PI/2,_=Math.sin(Math.max(y,5e-4)),M=Math.cos(y),w=Na+l,b=-w*_+Math.sqrt(w*w*(_*_-1)+Zh*Zh);for(let x=0;x<Xi;x++){let S=_*c+M*u*Math.cos(x/(Xi-1)*Math.PI),P=.0597*(1+S*S),R=a*a,L=.1194*(1-R)*(1+S*S)/((2+R)*Math.pow(1+R-2*a*S,1.5)),O=(g*Xi+x)*3,U=26,z=0,k=0,$=0,V=0;for(let j=0;j<U;j++){let X=(j+1)/U,it=b*X*X,B=it-V,I=V+B*.5;V=it;let Ft=Math.sqrt(w*w+I*I+2*w*I*_),Z=Ft-Na,ht=Math.exp(-Z/8e3)*B,Et=Math.exp(-Z/1200)*B;z+=ht,k+=Et,$+=Math.max(0,1-Math.abs(Z-25e3)/15e3)*B;let Vt=(w*c+I*S)/Ft;for(let ct=0;ct<3;ct++){let Dt=Math.exp(-(z*Yh[ct]+k*r*1.11+$*Bg[ct])),Me=Da(n,Z,Vt,ct);o[O+ct]+=s.forza*Dt*(Me*(ht*Yh[ct]*P+Et*r*L)+.03*(.35*Da(n,3e3,Math.max(.03,c+.02),ct)+.65*Da(n,22e3,Math.max(.06,c+.07),ct))*(ht*Yh[ct]+Et*r)*(.35+.65*Math.min(1,c*3+.25)))}}if(s.tinte){let[j,X,it]=s.tinte,B=Math.min(1,y/.55),I=.5+.5*Math.cos(x/(Xi-1)*Math.PI),Ft=I*I;for(let Z=0;Z<3;Z++){let ht=X[Z]+(j[Z]-X[Z])*Ft;o[O+Z]*=ht+(it[Z]-ht)*Math.sqrt(B)}}if(d){let j=Math.exp(-y*5)*.01+.0035;o[O]=o[O]*.55+j*1.25,o[O+1]=o[O+1]*.6+j*.95,o[O+2]=o[O+2]*.7+j*.95}}}let h=new Uint16Array(Xi*bn*4);for(let g=0;g<Xi*bn;g++){for(let y=0;y<3;y++)h[g*4+y]=xa.toHalfFloat(o[g*3+y]);h[g*4+3]=15360}let f=new ei(h,Xi,bn,mi,Qe);f.minFilter=f.magFilter=le,f.needsUpdate=!0;let p=new pt(Da(n,2e3,c,0),Da(n,2e3,c,1),Da(n,2e3,c,2)).multiplyScalar(s.forza),v=new pt(0,0,0),m=0;for(let g=0;g<bn-1;g++)for(let y=0;y<Xi;y++){let _=Math.pow((g+.5)/(bn-1),2)*Math.PI/2,M=Math.sin(_)*Math.cos(_)*(g+.5),w=(g*Xi+y)*3;v.r+=o[w]*M,v.g+=o[w+1]*M,v.b+=o[w+2]*M,m+=M}return v.multiplyScalar(1/m),{lut:f,sole:i,coloreSole:p,ambiente:v}}var ri=`
uniform sampler2D uLut; uniform vec3 uSole; uniform vec2 uSoleH; uniform vec3 uColSole; uniform vec3 uAmb; uniform vec3 uNeb; uniform vec3 uLampo;
vec3 cieloDir(vec3 d){
  float el = asin(clamp(d.y, 0.0, 1.0));
  float c = clamp(dot(normalize(d.xz + vec2(1e-5)), uSoleH), -1.0, 1.0);
  vec2 uv = vec2(acos(c) * 0.3183099, sqrt(el * 0.6366198));
  return texture2D(uLut, uv * vec2(${((Xi-1)/Xi).toFixed(6)}, ${((bn-1)/bn).toFixed(6)}) + vec2(${(.5/Xi).toFixed(6)}, ${(.5/bn).toFixed(6)})).rgb;
}
vec3 conAria(vec3 col, vec3 dir, float dist){
  vec3 t = exp(-uNeb * dist);
  return col * t + (cieloDir(vec3(dir.x, max(dir.y, 0.012), dir.z)) + uLampo * 0.25) * (1.0 - t);
}`;function Hg(s,t){let e=new Ht;e.setAttribute("position",new Wt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new ce({uniforms:Ue(oe({},s),{uCirri:{value:.5},uRumori:t.rumori,uStelle:{value:0},uScorri:s.uScorri}),vertexShader:`varying vec3 vDir;
      void main(){ vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
        vDir = transpose(mat3(viewMatrix)) * (v.xyz / v.w); gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:ri+`
      varying vec3 vDir; uniform sampler2D uRumori; uniform float uCirri, uStelle; uniform vec2 uScorri;
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = cieloDir(d);
        float cs = dot(d, uSole);
        float y = max(d.y, 0.0);
        // cirri: un velo altissimo di ghiaccio
        vec2 p = d.xz / (y + 0.10);
        float ci = texture2D(uRumori, p * 0.11 + uScorri * 0.0000012).r * 0.75 + texture2D(uRumori, p.yx * 0.23 + 0.37).r * 0.35;
        ci = smoothstep(0.34, 0.95, ci) * uCirri * smoothstep(0.02, 0.22, y);
        float avanti = 0.10 + 0.55 * pow(max(cs, 0.0), 6.0);
        col = mix(col, col * 0.55 + uColSole * avanti * 0.5 + uAmb * 0.55, ci * 0.62);
        // disco solare e alone
        col += uColSole * (smoothstep(0.99990, 0.99996, cs) * 60.0 + pow(max(cs, 0.0), 1800.0) * 1.3 + pow(max(cs, 0.0), 160.0) * 0.05);
        col += uLampo * (0.35 + 0.65 * ci) * smoothstep(-0.1, 0.5, y);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
      }`,depthWrite:!1,depthTest:!0}),n=new Zt(e,i);return n.frustumCulled=!1,n.renderOrder=5,n}function Yi(s,t,e,i=255,n=!1){let r=new ei(new Uint8Array([s,t,e,i]),1,1);return n&&(r.colorSpace=qe),r.needsUpdate=!0,r}async function $h(s,{ridotta:t=!1,srgb:e=!1,ripeti:i=!0,aniso:n=1,mip:r=!0}={}){let a,o={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{a=await createImageBitmap(s,o)}catch(c){a=await new Promise((u,d)=>{let h=new Image,f=URL.createObjectURL(s);h.onload=()=>{URL.revokeObjectURL(f),u(h)},h.onerror=()=>{URL.revokeObjectURL(f),d(new Error("immagine non valida"))},h.src=f})}if(t&&Math.max(a.width,a.height)>1024){let c=Math.round(a.width/2),u=Math.round(a.height/2),d=null;try{d=await createImageBitmap(a,Ue(oe({},o),{resizeWidth:c,resizeHeight:u,resizeQuality:"medium"})),d.width!==c&&(d=null)}catch(h){d=null}d||(d=document.createElement("canvas"),d.width=c,d.height=u,d.getContext("2d").drawImage(a,0,0,c,u)),a.close&&a.close(),a=d}let l=new Oe(a);return l.flipY=!1,l.premultiplyAlpha=!1,l.wrapS=l.wrapT=i?Qi:di,l.minFilter=r?Bi:le,l.generateMipmaps=r,l.anisotropy=n,e&&(l.colorSpace=qe),l.needsUpdate=!0,l.onUpdate=()=>{a.close&&a.close(),l.onUpdate=null},l}var Jh=class{constructor(t){this.base=t,this.blob=new Map,this.vivo=!0}async scarica(t){if(!this.blob.has(t)){let e=fetch(this.base+t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.blob()});e.catch(()=>this.blob.delete(t)),this.blob.set(t,e)}return this.blob.get(t)}async in(t,e,i){try{let n=await $h(await this.scarica(e),i);if(!this.vivo)return n.dispose(),!1;let r=t.value;return t.value=n,r&&r.dispose&&r.dispose(),!0}catch(n){return console.warn("scena: manca",e,n.message),!1}}};function xr(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Vg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);let p=Vg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Vg(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ii:u.gpuType;if(n===-1&&(n=d),n!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Wt(a,e,i),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let v=u.getComponent(h,p);o.setComponent(h+d,p,v)}}else a.set(u.array,l);l+=u.count*e}return n!==void 0&&(o.gpuType=n),o}var Jb=new Float64Array(1),E1=new Int32Array(Jb.buffer);var kg=`
uniform sampler2D uSpec; uniform mat4 uSpecM; uniform float uSpecK, uBagnato;
vec4 specchio(vec3 p, vec2 storto, float sfoca){
  if (uSpecK < 0.01) return vec4(0.0);
  vec4 q = uSpecM * vec4(p, 1.0); vec2 u = q.xy / q.w + storto; vec4 c = texture2D(uSpec, u) * 0.28;
  c += (texture2D(uSpec, u + vec2(0.25, 1.0) * sfoca) + texture2D(uSpec, u - vec2(0.25, 1.0) * sfoca)) * 0.20 + (texture2D(uSpec, u + vec2(-0.4, 2.2) * sfoca) + texture2D(uSpec, u - vec2(-0.4, 2.2) * sfoca)) * 0.16;
  return c * uSpecK;
}`,Gg=1,Kh=class{constructor(t){this.u=t,this.cam=new He,this.cam.layers.set(Gg),this.cam.matrixAutoUpdate=!1,this.rt=null,this.piano=new Li,this.cl=new pe,this.q=new pe,this.v=new A,this.m=new A,this.su=new A,this.N=new A(0,1,0),this.meta=new Bt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}misura(t,e,i){let n=Math.max(32,Math.round(t*i)),r=Math.max(18,Math.round(e*i));if(!i){this.distruggi();return}this.rt?this.rt.setSize(n,r):(this.rt=new De(n,r,{type:Qe,minFilter:le,magFilter:le}),this.u.uSpec.value=this.rt.texture)}includi(t){t.traverse(this.segna)}segna(t){t.layers.enable(Gg)}disegna(t,e,i,n,r){if(this.u.uSpecK.value=this.rt?r:0,!this.rt||r<.01)return;let a=this.cam,o=i.matrixWorld.elements;a.position.set(i.position.x,2*n-i.position.y,i.position.z),this.m.set(a.position.x-o[8],a.position.y+o[9],a.position.z-o[10]),this.su.set(o[4],-o[5],o[6]),a.up.copy(this.su),a.lookAt(this.m),a.updateMatrix(),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.projectionMatrix.copy(i.projectionMatrix),this.u.uSpecM.value.copy(this.meta).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.piano.setFromNormalAndCoplanarPoint(this.N,this.v.set(0,n-.02,0)).applyMatrix4(a.matrixWorldInverse);let l=this.piano,c=this.cl.set(l.normal.x,l.normal.y,l.normal.z,l.constant),u=a.projectionMatrix.elements,d=this.q;d.set((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]),c.multiplyScalar(2/c.dot(d)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let h=t.getRenderTarget(),f=t.shadowMap.autoUpdate,p=t.getClearAlpha();t.shadowMap.autoUpdate=!1,this.u.uSpecK.value=0,t.setRenderTarget(this.rt),t.setClearAlpha(0),t.clear(),t.render(e,a),t.setRenderTarget(h),t.setClearAlpha(p),t.shadowMap.autoUpdate=f,this.u.uSpecK.value=r}distruggi(){this.rt&&(this.rt.dispose(),this.rt=null),this.u.uSpecK.value=0}};var _r=2600,Ua=46;function $b(){let s=document.createElement("canvas");s.width=512,s.height=2048;let t=s.getContext("2d"),e=512,i=2048,n=i/_r,r=e/Ua;t.fillStyle="#000",t.fillRect(0,0,e,i),t.globalCompositeOperation="lighter";for(let o=0;o<240;o++){let l=Math.random()<.5?-1:1;t.fillStyle="rgba(0,255,0,.10)",t.fillRect(e/2+l*(3.8+(Math.random()-.5)*2.2)*r,i-(200+Math.random()*520)*n,3+Math.random()*7,(30+Math.random()*150)*n)}for(let o=0;o<70;o++)t.fillStyle=`rgba(0,0,255,${.15+Math.random()*.4})`,t.fillRect(Math.random()*e,Math.random()*i,20+Math.random()*120,4+Math.random()*30);t.fillStyle="rgb(240,0,0)",t.fillRect(8,0,9,i),t.fillRect(e-17,0,9,i);for(let o=0;o<12;o++){let l=(o<6?-1:1)*(2.6+o%6*3.1);t.fillRect(e/2+l*r-9,i-46*n,18,36*n)}for(let o=120;o<_r-60;o+=60)t.fillRect(e/2-4.5,i-o*n,9,32*n);for(let o of[-1,1]){t.fillRect(e/2+o*9*r-32,i-345*n,64,45*n);for(let[l,c]of[[190,3],[490,2],[640,1]])for(let u=0;u<c;u++)t.fillRect(e/2+o*(8+u*3)*r-8,i-l*n,16,24*n)}let a=new Qn(s);return a.anisotropy=8,a}function Kb(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=(n,r)=>{let a=Math.sin(n*127.1+r*311.7)*43758.5453;return a-Math.floor(a)};for(let n=0;n<520;n++){let r=e(n,1)*1024,a=60+e(n,2)*110,o=60+e(n,3)*60,l=e(n,4)<.25,c=26+e(n,5)*34;for(let u=0;u<26;u++){let d=e(n,u+9),h=e(n,u+40),f=250-a*(.18+.82*h),p=l?9:12+14*(1-Math.abs(h-.6)),v=r+(d-.5)*(l?16:o),m=c*(.55+.75*h);t.fillStyle=`rgba(${m*.95|0},${m*1.15|0},${m*.62|0},.9)`,t.beginPath(),t.arc((v%1024+1024)%1024,f,p*(.4+.6*d),0,7),t.fill()}}t.fillStyle="#232a18",t.fillRect(0,226,1024,30),t.fillStyle="#c9c6bd",t.fillRect(0,330,620,180),t.fillStyle="#9a978f",t.fillRect(0,330,620,14),t.fillStyle="#26333b",t.fillRect(0,366,620,62),t.fillRect(0,448,620,46);for(let n=0;n<62;n++){let r=50+e(n,7)*70;t.fillStyle=`rgb(${r*.75|0},${r|0},${r*1.15|0})`,t.fillRect(n*10+1,368,8,58),e(n,8)>.35&&t.fillRect(n*10+1,450,8,42)}t.fillStyle="rgba(60,50,40,.16)";for(let n=0;n<90;n++)t.fillRect(e(n,3)*620,344,2+e(n,4)*5,20+e(n,5)*150);t.fillStyle="#8f979b",t.fillRect(640,330,230,180);for(let n=0;n<46;n++)t.fillStyle=n%2?"#838b8f":"#979fa3",t.fillRect(640+n*5,330,5,180);t.fillStyle="#3b454a",t.fillRect(668,390,174,120),t.fillStyle="#4b575d";for(let n=0;n<6;n++)t.fillRect(670+n*29,392,26,118);t.fillStyle="#d2cfc6",t.fillRect(890,400,60,110),t.fillStyle="#b5b2a9",t.fillRect(930,400,20,110),t.fillStyle="#1f2d36",t.fillRect(880,340,100,46),t.fillStyle="#56717f",t.fillRect(884,346,92,22),t.fillStyle="#c94a2c",t.fillRect(880,386,100,8);let i=new Qn(s);return i.colorSpace=qe,i.flipY=!1,i.anisotropy=4,i.wrapS=Qi,i}var Sp=kg+`
uniform sampler2D uSagoma; uniform mat4 uSagomaM; uniform float uSagomaK, uSagomaR;
// ombra dell'aereo a terra: x = sole coperto (nitida), y = cielo coperto (larga e morbida)
vec2 ombraAereo(vec3 p){
  if (uSagomaK < 0.01) return vec2(0.0);
  vec2 u = (uSagomaM * vec4(p, 1.0)).xy * 0.5 + 0.5; float f = 0.0, e = uSagomaR / 512.0;                // pi\xF9 alto \xE8 l'aereo, pi\xF9 larga la penombra
  if (u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0) f = (texture2D(uSagoma, u + vec2(e, 0.3 * e)).r + texture2D(uSagoma, u - vec2(e, 0.3 * e)).r + texture2D(uSagoma, u + vec2(-0.3 * e, e)).r + texture2D(uSagoma, u + vec2(0.3 * e, -e)).r) * 0.17 + (texture2D(uSagoma, u + e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u - e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u + e * vec2(-1.2, 2.0)).r + texture2D(uSagoma, u + e * vec2(1.2, -2.0)).r) * 0.08;
  vec2 q = p.xz / vec2(4.0, 21.0), r = (p.xz - vec2(0.0, 1.5)) / vec2(17.0, 5.5);
  return vec2(f, max(exp(-dot(q, q) * 1.6), 0.65 * exp(-dot(r, r) * 1.6)) * 0.72) * uSagomaK;
}`,Qh=class{constructor(t,e,i){this.gruppo=new pi,this.gruppo.visible=!1,this.x=0,this.z=0;let n=new ci(Ua,_r,1,40);n.rotateX(-Math.PI/2),n.translate(0,0,-_r/2);let r=new ci(190,26);r.rotateX(-Math.PI/2),r.translate(118,-.03,-620);let a=new ci(190,26);a.rotateX(-Math.PI/2),a.translate(118,-.03,-1500);let o=new ci(90,1250);o.rotateX(-Math.PI/2),o.translate(250,-.04,-1060);for(let _ of[r,a,o]){let M=_.attributes.uv;for(let w=0;w<M.count;w++)M.setXY(w,.24,.997)}this.mat=new ce({uniforms:Ue(oe(oe({},t),i),{uMappa:{value:$b()},uRumori:e.rumori,uScorri:t.uScorri}),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:ri+Sp+`uniform sampler2D uMappa, uRumori; uniform vec2 uScorri; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 m = vP.xz + uScorri; vec3 s = texture2D(uMappa, vU).rgb;
          float largo = texture2D(uRumori, m / 130.0).b, medio = texture2D(uRumori, m / 17.0).b, gr = mix(texture2D(uRumori, m / 1.9).b, 0.5, smoothstep(25.0, 160.0, d)), scia = texture2D(uRumori, vec2(m.x / 9.0, m.y / 520.0)).b;
          float gomma = s.g * (0.6 + 0.8 * scia), usura = smoothstep(0.30, 0.62, medio * 0.5 + gr * 0.5 + 0.12);
          vec3 a = vec3(0.115, 0.113, 0.110) * (0.62 + 0.45 * largo + 0.35 * medio + 0.7 * (gr - 0.5)); a = mix(a, a * 0.55, s.b * 0.6); a = mix(a, vec3(0.018), clamp(gomma, 0.0, 0.85));
          vec2 gi = abs(fract(m / vec2(7.7, 15.0)) - 0.5); float fug = smoothstep(0.4965, 0.4995, max(gi.x, gi.y)) * smoothstep(220.0, 40.0, d); a *= 1.0 - 0.55 * fug;
          a = mix(a, vec3(0.62, 0.61, 0.57) * (0.75 + 0.3 * medio), s.r * usura * (1.0 - 0.6 * clamp(gomma, 0.0, 1.0)));
          float um = clamp(smoothstep(0.66 - uBagnato * 0.42, 0.92 - uBagnato * 0.62, largo * 0.65 + medio * 0.35) * min(1.0, uBagnato * 2.0), 0.0, 1.0); a *= 1.0 - 0.45 * um;   // velo d'acqua e pozzanghere
          vec2 om = ombraAereo(vP); float sole = max(uSole.y, 0.0) * (1.0 - om.x);
          vec3 N = normalize(vec3((gr - 0.5) * 0.25, 1.0, (medio - 0.5) * 0.16)), H = normalize(uSole - V); float F = 0.03 + 0.55 * pow(1.0 - max(-V.y, 0.0), 5.0);
          vec3 c = a * (uColSole * sole * 0.3183 + uAmb * (1.0 - om.y) + uLampo * 0.3) + F * (0.25 + 0.30 * (1.0 - medio)) * cieloDir(reflect(V, N)) * (1.0 - om.y * 0.7) + uColSole * (1.0 - om.x) * pow(max(dot(N, H), 0.0), 60.0) * 0.045 * (0.4 + F * 4.0);
          if (um > 0.01) { vec2 st = (vec2(gr, medio) - 0.5) * (1.3 - um) ; vec3 Nb = normalize(vec3(st.x * 0.10, 1.0, st.y * 0.10)); float Fb = 0.02 + 0.98 * pow(1.0 - max(-dot(Nb, V), 0.0), 5.0);
            vec4 r = specchio(vP, st * 0.012, 0.0035); c = mix(c, cieloDir(reflect(V, Nb)) * (1.0 - r.a) + r.rgb, um * Fb); }
          gl_FragColor = vec4(conAria(c, V, d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let l=new Zt(xr([n,r,a,o]),this.mat);l.renderOrder=4,l.frustumCulled=!1,this.gruppo.add(l);let c=[],u=[],d=(_,M,w,b,x,S=1,P=.45)=>{c.push(_,P,M),u.push(w*S,b*S,x*S)};for(let _=0;_<=_r;_+=60)for(let M of[-1,1])d(M*(Ua/2+1.5),-_,1,.86,.6);for(let _=30;_<=_r;_+=45)d(0,-_,1,.97,.9,.4,.05);for(let _=-Ua/2;_<=Ua/2;_+=3)d(_,2,.12,1,.45,1.1),d(_,-_r,1,.08,.05);for(let _=40;_<=900;_+=30)for(let M of _%300===0?[-12,-9,-6,-3,0,3,6,9,12]:[-2,0,2])d(M,_,1,.95,.85,1.3,1);for(let _=0;_<4;_++)d(-Ua/2-16-_*9,-310,1,_<2?.95:.08,_<2?.85:.05,2.2,.8);for(let _=-60;_>-1500;_-=50)d(205,_,.15,.35,1,.8);let h=new Ht;h.setAttribute("position",new Wt(new Float32Array(c),3)),h.setAttribute("color",new Wt(new Float32Array(u),3)),this.uL={uForza:{value:3},uAlt:{value:720}},this.luci=new js(h,new ce({uniforms:Ue(oe({},this.uL),{uTempo:t.uTempo}),transparent:!0,depthWrite:!1,blending:Ps,vertexShader:`attribute vec3 color; uniform float uAlt, uTempo; varying vec3 vC; void main(){ vec4 v = viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v;
        float d = -v.z, px = uAlt * projectionMatrix[1][1] * 0.5 / d; gl_PointSize = clamp(px * 0.9, 2.0, uAlt * 0.020); vC = color * clamp(1.0 - d / 7000.0, 0.2, 1.0);
        if (position.z > 30.0) { float q = fract(uTempo * 1.6 + position.z / 900.0); vC *= 0.7 + 2.0 * step(0.94, q); } }`,fragmentShader:`uniform float uForza; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * uForza * (exp(-r * r * 9.0) * 1.3 + 0.06 * max(0.0, 1.0 - r)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.luci.renderOrder=11,this.luci.frustumCulled=!1,this.gruppo.add(this.luci);let f=[],p=[],v=[],m=(_,M,w,b,x,S,P,R,L,O,U)=>{f.push(_,x,M,w,x,b,w,S,b,_,x,M,w,S,b,_,S,M),p.push(P,O,L,O,L,R,P,O,L,R,P,R);for(let z=0;z<6;z++)v.push(U)},g=(_,M,w,b,x,S,P,R,L)=>{m(_,M+w/2,_,M-w/2,0,x,S,P,R,L,1),m(_,M+w/2,_+b,M+w/2,0,x,S,P,S+(R-S)*.25,L,.6),m(_,M-w/2,_+b,M-w/2,0,x,S,P,S+(R-S)*.25,L,.6)};g(330,-980,210,60,21,0,.645,.605,.995),g(330,-1290,75,70,19,.625,.645,.85,.995),g(330,-1385,75,70,19,.625,.645,.85,.995),g(345,-800,9,9,30,.87,.79,.93,.995),m(341,-793,341,-807,30,37,.86,.664,.957,.77,1);for(let _=0;_<16;_++){let M=900-_*300;m(560+_%3*45,M,560+_%4*30,M-320,-1,17+_*7%5*2,_*.37,.02,_*.37+2.2,.5,1),m(-420-_%3*60,M,-430-_%4*40,M-320,-1,15+_*5%7,_*.53,.02,_*.53+2.2,.5,1)}for(let _=0;_<6;_++)m(-900+_*330,-3500-_%2*120,-560+_*330,-3520,-1,19,_*.41,.02,_*.41+2.3,.5,1);let y=new Ht;y.setAttribute("position",new wt(f,3)),y.setAttribute("uv",new wt(p,2)),y.setAttribute("aL",new wt(v,1)),this.quinte=new Zt(y,new ce({uniforms:Ue(oe({},t),{uMappa:{value:Kb()}}),side:Ze,vertexShader:"attribute float aL; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vU = uv; vL = aL; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:ri+`uniform sampler2D uMappa; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vec4 t = texture2D(uMappa, vU); if (t.a < 0.5) discard; vec3 V = vP - cameraPosition; float d = length(V);
        vec3 c = t.rgb * (uColSole * 0.3183 * (0.35 + 0.35 * max(-uSole.x, 0.0) + 0.2 * uSole.y) * vL + uAmb * 0.75); gl_FragColor = vec4(conAria(c, V / d, d * 1.4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.quinte.frustumCulled=!1,this.gruppo.add(this.quinte)}posa(t,e){this.x=t,this.z=e}aggiorna(t,e,i,n,r){this.gruppo.visible&&(this.gruppo.position.set(this.x-e.x,-i+.06,this.z-e.y),this.uL.uAlt.value=r)}distruggi(){this.gruppo.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms.uMappa&&t.material.uniforms.uMappa.value.dispose(),t.material.dispose())})}},Qb=(s,t)=>new ce({uniforms:Ue(oe({},s),{uRumori:t.rumori}),vertexColors:!0,side:Ze,vertexShader:"varying vec3 vC, vP, vN, vL; void main(){ vC = color; vL = position; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:ri+`uniform sampler2D uRumori; varying vec3 vC, vP, vN, vL; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
    float l = dot(N, uSole), tr = max(-l, 0.0) * 0.28; vec2 tq = vec2(atan(vL.z, vL.x) * 1.6, vL.y * 0.11); float tr1 = texture2D(uRumori, tq).b, tr2 = texture2D(uRumori, tq * 5.3).b, rete = smoothstep(0.47, 0.5, abs(fract(vL.y * 0.55) - 0.5)); N = normalize(N + vec3(tr1 - 0.5, tr2 - 0.5, 0.5 - tr1) * 0.28); l = dot(N, uSole);   // tela: pieghe, trama, cuciture
    vec3 c = vC * (0.72 + 0.36 * tr1 + 0.20 * tr2) * (1.0 - 0.25 * rete) * (uColSole * (max(l, 0.0) + tr) * 0.3183 + uAmb * (0.62 + 0.38 * N.y) + uLampo * 0.3);
    gl_FragColor = vec4(conAria(c, V, d * 1.5), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});function Wg(s,t,e,i,n=6){let r=t*n,a=s.length-1,o=[],l=[],c=[],u=new pt;for(let h=0;h<=a;h++)for(let f=0;f<=r;f++){let p=f/r*Math.PI*2,v=f%n/n,m=1+e*(Math.sin(v*Math.PI)-.6),[g,y]=s[h];o.push(Math.cos(p)*g*m,y,Math.sin(p)*g*m),i(u,Math.min(t-1,f/n|0),h/a);let _=v===0?.55:1;l.push(u.r*_,u.g*_,u.b*_)}for(let h=0;h<a;h++)for(let f=0;f<r;f++){let p=h*(r+1)+f;c.push(p,p+r+1,p+1,p+1,p+r+1,p+r+2)}let d=new Ht;return d.setAttribute("position",new wt(o,3)),d.setAttribute("color",new wt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function oc(s,t,e,i){let n=s.attributes.position.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=t,r[a*3+1]=e,r[a*3+2]=i;return s.setAttribute("color",new Wt(r,3)),s.deleteAttribute("uv"),s}function qg(s,t,e,i,n,r,a){let o=new A(s,t,e),l=new A(i,n,r),c=new mn(a,a,o.distanceTo(l),4,1,!0);return c.applyQuaternion(new Ge().setFromUnitVectors(new A(0,1,0),l.clone().sub(o).normalize())),c.translate((s+i)/2,(t+n)/2,(e+r)/2),oc(c,.05,.05,.05)}var jh=class{constructor(t,e){this.gruppo=new pi,this.mat=Qb(t,e),this.t=-1,this.tp=-1,this.v=new A;let i=[];for(let h=0;h<=30;h++){let f=h/30,p=-19+41*f,v=f<.42?2.6+15.4*Math.pow(f/.42,.78):18*Math.sqrt(Math.max(0,1-Math.pow((f-.42)/.58,2.15)));i.push([Math.max(v,.02),p])}let n=Wg(i,24,.045,(h,f,p)=>{p>.36&&p<.5?h.setRGB(.55,.4,.1):p>.34&&p<.52?h.setRGB(.55,.05,.03):h.setRGB(...f%3===0?[.62,.58,.47]:[.42,.035,.025])}),r=oc(new qi(3.2,2,2.4),.2,.11,.045);r.translate(0,-28,0);let a=oc(new qi(3.5,.25,2.7),.09,.04,.02);a.translate(0,-27,0);let o=oc(new mn(.3,.4,1,8),.3,.3,.32);o.translate(0,-24,0);let l=[n,r,a,o];for(let h of[-1,1])for(let f of[-1,1])l.push(qg(h*1.5,-27,f*1.1,h*1.8,-19,f*1.8,.05));this.pallone=new Zt(xr(l.map(h=>h.toNonIndexed())),this.mat),this.pallone.visible=!1,this.pallone.frustumCulled=!1;let c=[];for(let h=0;h<=10;h++){let f=h/10*1.45;c.push([Math.sin(f)*3.6+.02,Math.cos(f)*2.6])}let u=[Wg(c.reverse(),14,.06,(h,f)=>h.setRGB(...f%2?[.7,.67,.58]:[.03,.1,.12]))];for(let h=0;h<10;h++){let f=h/10*6.283;u.push(qg(Math.cos(f)*3.5,.3,Math.sin(f)*3.5,0,-5.2,0,.018))}let d=(h,f,p,v,m,g,y,_=0)=>{h.rotateX(_),h.translate(f,p,v),u.push(oc(h,m,g,y))};d(new pn(.26,.6,4,10),0,-5.7,0,.03,.12,.15),d(new In(.17,10,8),0,-4.95,0,.5,.3,.2);for(let h of[-1,1])d(new pn(.1,.75,3,8),h*.16,-6.6,.1,.02,.02,.04,.3),d(new pn(.07,.6,3,8),h*.36,-5.05,0,.03,.12,.15);this.para=new Zt(xr(u.map(h=>h.index?h.toNonIndexed():h)),this.mat),this.para.visible=!1,this.para.frustumCulled=!1,this.gruppo.add(this.pallone,this.para)}arriva(){this.t=0,this.lato=0,this.pallone.visible=!0}via(){this.t>=0&&this.t<6.5&&(this.t=6.5)}paracadute(t){this.tp=0,this.para.visible=!0,this.para.position.set(t.x-4,t.y-2,t.z+2),this.v.set(-3,-3,6)}aggiorna(t,e,i){if(this.t>=0){this.t+=t;let n=this.t/9,r=n<1?-900+860*(1-Math.pow(1-n,1.7)):-40+(this.t-9)*150;this.lato+=(-Math.sign(i.roll||1)*Math.min(1,Math.abs(i.roll)*3)-this.lato)*Math.min(1,t);let a=(this.lato||.2)*(26+22*Math.min(1,n));this.pallone.position.set(8+a,2+Math.sin(this.t*.5),r),this.pallone.rotation.set(Math.sin(this.t)*.02,this.t*.06,Math.sin(this.t*.7)*.02),r>260&&(this.t=-1,this.pallone.visible=!1)}if(this.tp>=0){this.tp+=t;let n=Math.min(1,this.tp/1.1),r=.06+.94*n*n*(3-2*n);this.para.scale.set(r,.5+.5*r,r),this.v.z+=(34-this.v.z)*Math.min(1,t*.6),this.v.y+=(-6-this.v.y)*t,this.para.position.addScaledVector(this.v,t),this.para.rotation.z=Math.sin(this.tp*1.6)*.16,this.tp>9&&(this.tp=-1,this.para.visible=!1)}}distruggi(){this.pallone.geometry.dispose(),this.para.geometry.dispose(),this.mat.dispose()}};function jb(s,t,e){let i=[],n=[],r=(o,l,c)=>{let u=i.length/3,d=s/2;for(let h=0;h<=s;h++)for(let f=0;f<=s;f++){let p=f-d,v=h-d,m=c===0&&(f===0||h===0||f===s||h===s)?1:0;i.push(p,v,c+m*.5)}for(let h=0;h<s;h++)for(let f=0;f<s;f++){let p=f-d,v=h-d;if(l&&p>=-l&&p<l&&v>=-l&&v<l)continue;let m=u+h*(s+1)+f;n.push(m,m+s+1,m+1,m+1,m+s+1,m+s+2)}};r(t,0,0),r(e,Math.floor(s/2*t/e)-1,1);let a=new Ht;return a.setAttribute("position",new Wt(new Float32Array(i),3)),a.setIndex(i.length/3>65535?new Wt(new Uint32Array(n),1):new Wt(new Uint16Array(n),1)),a}var t1={basso:[72,260,1300],medio:[128,150,750],alto:[176,110,600]},Xg=`
  uniform vec2 uScorri, uCelle; uniform float uTessera, uRilievo, uQuotaT;
  vec2 posGriglia(out float orlo){
    float fuori = step(0.9, position.z); orlo = step(0.25, position.z) * (1.0 - fuori);
    float cella = mix(uCelle.x, uCelle.y, fuori);
    vec2 snap = floor(uScorri / uCelle.y) * uCelle.y;      // le celle restano ferme sul terreno
    return position.xy * cella + snap;
  }`,td=class{constructor(t,e,i,n){this.U=t,this.gruppo=new pi,this.u={uTerraC:{value:Yi(70,78,50,255,!0)},uTerraN:{value:Yi(128,128,60)},uTessera:{value:15e3},uRilievo:{value:1e3},uMareQ:{value:.2},uMare:{value:new pt},uNotte:{value:0},uPista:{value:new pe(0,0,0,0)},uSoloMare:{value:0},uCelle:{value:new tt},uOmbre:{value:.5},uQuotaT:{value:1500}},this.mat=new ce({uniforms:Ue(oe(oe(oe({},t),this.u),n),{uRumori:e.rumori,uOnde:e.onde}),vertexShader:`${Xg}
        uniform sampler2D uTerraN; uniform float uMareQ, uSoloMare; uniform vec4 uPista; varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          float orlo; vec2 m = posGriglia(orlo); vM = m;
          float h = textureLod(uTerraN, m / uTessera, 1.0).b;
          // attorno alla pista il terreno si spiana
          vec2 dp = (m - uPista.xy) / vec2(4200.0, 6500.0); vPista = uPista.z * smoothstep(1.0, 0.55, length(dp));
                    h = mix(h, 0.0, uSoloMare);
          float y = mix(max(h - max(uMareQ, 0.0), 0.0), 0.0, vPista) * uRilievo;      // l'aeroporto \xE8 a quota zero esatta
          vec2 r = m - uScorri;
          vP = vec3(r.x, y - uQuotaT - orlo * 260.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,fragmentShader:ri+Sp+`
        uniform sampler2D uTerraC, uTerraN, uRumori, uOnde; uniform vec2 uScorri; uniform float uTessera, uMareQ, uNotte, uTempo, uOmbre, uSoloMare, uQuotaT; uniform vec3 uMare; uniform vec4 uPista;
        varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          vec2 uv = vM / uTessera;
          vec4 nh = texture2D(uTerraN, uv); vec3 alb = texture2D(uTerraC, uv).rgb;
          float h = mix(nh.b, 0.0, uSoloMare); h = mix(h, 1.0, step(0.02, vPista));
          float acqua = smoothstep(0.004, -0.004, h - uMareQ);
          float fine = texture2D(uRumori, vM / 900.0).b, largo = texture2D(uRumori, vM / 37000.0).g;
          float ombra = 1.0 - uOmbre * smoothstep(0.50, 0.66, texture2D(uRumori, vM / 21000.0 + vec2(uTempo * 0.0004, 0.0)).g);
          vec3 col;
          if (uNotte > 0.5) {
            vec3 l = alb * alb * 1.25; l = mix(l, l * 0.04, acqua);
            float tr = 0.8 + 0.4 * sin(uTempo * 5.0 + fine * 60.0);
            col = l * l * 1.9 * tr + l * 0.34 + vec3(0.0012, 0.0016, 0.0022) * (0.5 + fine);
            col += (uColSole * 0.02 + uLampo * 0.25) * (0.15 + 0.5 * nh.b) * (0.5 + fine) * 0.4;
            col = mix(col, vec3(0.004, 0.005, 0.005) * (0.5 + fine), vPista * 0.9);
          } else {
            vec3 N = normalize(vec3(-(nh.r - 0.5) * 3.0 - (fine - 0.5) * 0.22, 1.0, -(nh.g - 0.5) * 3.0 - (fine - 0.5) * 0.22));
            vec3 erba = vec3(0.0);
            if (vPista > 0.0) { // prato dell'aeroporto: chiazze secche, falciature, fili
              float e1 = texture2D(uRumori, vM / 210.0).b, e2 = texture2D(uRumori, vM / 23.0).b, e3 = mix(texture2D(uRumori, vM / 2.7).b, 0.5, smoothstep(20.0, 180.0, dist)), fal = 0.5 + 0.5 * sin(vM.x * 0.35);
              erba = mix(vec3(0.085, 0.118, 0.040), vec3(0.235, 0.205, 0.105), smoothstep(0.35, 0.72, e1 * 0.55 + e2 * 0.45)) * (0.55 + 0.9 * e3) * (0.86 + 0.14 * smoothstep(0.4, 0.6, fal)) * (0.75 + 0.5 * e2);
              erba = mix(erba, alb, smoothstep(0.0, 1.0, length((vM - uPista.xy) / vec2(1400.0, 3600.0)) - 0.35) * 0.9); }
            alb = mix(alb, erba, smoothstep(0.0, 0.25, vPista)); N = normalize(mix(N, vec3(0.0, 1.0, 0.0), vPista * 0.9));
            float ripido = smoothstep(0.35, 0.9, length(nh.rg - 0.5) * 3.0);      // pareti: strati di roccia, non strisce
            if (ripido > 0.01) { float st = texture2D(uRumori, vec2((vM.x + vM.y) / 700.0, (vP.y + uQuotaT) / 260.0)).b, s2 = texture2D(uRumori, vec2((vM.x - vM.y) / 2300.0, (vP.y + uQuotaT) / 900.0)).b; fine = mix(fine, st * 0.6 + s2 * 0.4, ripido * 0.85); N = normalize(N + vec3(st - 0.5, 0.0, s2 - 0.5) * ripido * 0.9); }
            float vicino = smoothstep(5000.0, 600.0, dist); if (vicino > 0.0) fine += (texture2D(uRumori, vM / 170.0).b - 0.5) * vicino * 0.8 + (texture2D(uRumori, vM / 47.0).b - 0.5) * smoothstep(1500.0, 200.0, dist) * 0.7;
            alb *= (0.62 + 0.76 * fine) * (0.82 + 0.36 * largo);
            float nl = max(dot(N, uSole), 0.0);
            vec2 om = ombraAereo(vP); col = alb * (uColSole * nl * ombra * (1.0 - om.x) * 0.3183 + uAmb * (0.55 + 0.45 * N.y) * (1.0 - om.y) + uLampo * 0.3);
          }
          if (acqua > 0.0) {
            float lon = clamp(dist / 9000.0, 0.0, 1.0);
            vec2 o1 = texture2D(uOnde, vM / 260.0 + uTempo * vec2(0.010, 0.007)).rg - 0.5, o2 = texture2D(uOnde, vM.yx / 1150.0 - uTempo * vec2(0.003, 0.004)).rg - 0.5;
            vec3 o3 = texture2D(uOnde, vM / 61.0 + uTempo * vec2(-0.02, 0.03)).rgb - 0.5;
            vec2 s = o1 * mix(0.26, 0.05, lon) + o2 * 0.16 + o3.rg * 0.20 * smoothstep(1400.0, 100.0, dist);
            vec3 N = normalize(vec3(s.x, 1.0, s.y)); float nv = max(-dot(N, V), 0.02);
            float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); F *= mix(1.0, 0.62, lon);
            vec3 R = reflect(V, N); R.y = abs(R.y) + 0.03;
            float prof = clamp((uMareQ - h) * 7.0, 0.0, 1.0); prof = mix(prof, 1.0, uSoloMare);
            vec3 fondo = mix(alb * vec3(0.35, 0.78, 0.72), uMare * 3.1416, smoothstep(0.0, 0.42, prof));
            vec3 m = fondo * (uColSole * max(uSole.y, 0.0) * ombra * (1.0 - 0.6 * ombraAereo(vP).x) * 0.3183 + uAmb) * (1.0 - 0.5 * ombraAereo(vP).y);
            vec3 H = normalize(uSole - V); float rug = mix(0.012, 0.05, lon); float nh2 = max(dot(N, H), 0.0);
            float D = rug / (3.1416 * pow(nh2 * nh2 * (rug - 1.0) + 1.0, 2.0));
            vec4 sp = specchio(vP, s * 0.10, 0.004); m = mix(m, cieloDir(normalize(R)) * 0.92 * (1.0 - sp.a) + sp.rgb, max(F, sp.a * 0.10)) + uColSole * ombra * min(D, 24.0) * 0.045 * (0.25 + F);
            float riva = smoothstep(0.10, 0.0, prof) * smoothstep(0.35, 0.65, o3.b + 0.5 + 0.1 * sin(uTempo + fine * 9.0));
            m += (uColSole * 0.10 + uAmb) * 0.55 * (riva + smoothstep(0.30, 0.42, o3.b + o1.x * 0.3) * 0.25 * smoothstep(2500.0, 300.0, dist));
            m += uLampo * 0.02;
            col = mix(col, m, acqua * (uNotte > 0.5 ? 0.55 : 1.0));
          }
          col = conAria(col, V, dist);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.terra=new Zt(new Ht,this.mat),this.terra.frustumCulled=!1,this.terra.renderOrder=3,this.uN={uTessera:{value:9e3},uRilievo:{value:420},uQuotaT:{value:1500},uCelle:this.u.uCelle,uForza:{value:1}},this.matNubi=new ce({uniforms:Ue(oe(oe({},t),this.uN),{uRumori:e.rumori}),transparent:!0,depthWrite:!1,vertexShader:`${Xg}
        uniform sampler2D uRumori; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ float a = textureLod(uRumori, m / 23000.0, 2.0).g, b = textureLod(uRumori, m / 9000.0 + 0.3, 2.0).g; return a * 0.65 + b * 0.35; }
        void main(){ float orlo; vec2 m = posGriglia(orlo); vM = m; vec2 r = m - uScorri;
          vP = vec3(r.x, (alt(m) - 0.5) * uRilievo * 2.2 - uQuotaT - orlo * 200.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:ri+`
        uniform sampler2D uRumori; uniform float uRilievo, uForza, uTempo; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ return texture2D(uRumori, m / 23000.0).g * 0.58 + texture2D(uRumori, m / 9000.0 + 0.3).g * 0.30 + texture2D(uRumori, m / 2900.0).g * 0.12; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float e = 130.0 + dist * 0.012, h = alt(vM), hx = alt(vM + vec2(e, 0.0)), hz = alt(vM + vec2(0.0, e));
          vec3 N = normalize(vec3((h - hx) * uRilievo * 3.4 / e, 1.0, (h - hz) * uRilievo * 3.4 / e));
          float ho = alt(vM + uSole.xz * (420.0 + dist * 0.01));          // ombra portata dalle creste
          float om = smoothstep(0.10, -0.05, ho - h - uSole.y * 0.10);
          float nl = clamp(dot(N, uSole) * 0.62 + 0.38, 0.0, 1.0);
          float cs = max(dot(V, uSole), 0.0), ao = smoothstep(0.30, 0.62, h);
          vec3 col = uColSole * 0.285 * nl * mix(0.30, 1.0, om) * (0.55 + 0.45 * ao) * (1.0 + 1.1 * pow(cs, 5.0)) + uAmb * (0.50 + 0.55 * ao) + uLampo * 0.4 * ao;
          float a = smoothstep(0.37, 0.50, h) * uForza * (1.0 - 0.25 * exp(-dist * 0.0004));
          a *= smoothstep(60.0, 500.0, dist);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.nubi=new Zt(this.terra.geometry,this.matNubi),this.nubi.frustumCulled=!1,this.nubi.renderOrder=6,this.nubi.visible=!1;let r=new ci(1,1,420,1);this.uC={uAlpi:{value:Yi(128,128,90)},uQuotaT:this.u.uQuotaT},this.cima=new Zt(r,new ce({uniforms:Ue(oe(oe({},t),this.uC),{uRumori:e.rumori}),side:Ze,vertexShader:`uniform sampler2D uRumori; uniform float uQuotaT; varying vec3 vP; varying vec2 vU; varying float vH;
        void main(){ float a = position.x * 2.5; vU = vec2(position.x * 3.0, uv.y); float r = textureLod(uRumori, vec2(position.x * 2.3, 0.21), 2.0).g * 0.55 + abs(textureLod(uRumori, vec2(position.x * 5.1, 0.63), 3.0).g - 0.5) * 1.1 + textureLod(uRumori, vec2(position.x * 3.7, 0.33), 1.0).b * 0.25;
          vH = (700.0 + 4300.0 * r) * smoothstep(0.5, 0.36, abs(position.x)); float R = 52000.0; vP = vec3(sin(a) * R, -uQuotaT - 300.0 + uv.y * vH, -cos(a) * R); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:ri+`uniform sampler2D uRumori; varying vec3 vP; varying vec2 vU; varying float vH;
        void main(){ vec3 V = normalize(vP - cameraPosition); float alt = vU.y * vH; vec2 q = vec2(vU.x * 5.0 + alt / 21000.0, alt / 9000.0); vec2 q2 = q * 0.55 + 0.3; float a = texture2D(uRumori, q * 0.45).g * 0.55 + texture2D(uRumori, q2).b * 0.45, b = texture2D(uRumori, q * 0.45 + vec2(0.012, 0.020)).g * 0.55 + texture2D(uRumori, q2 + vec2(0.005, 0.009)).b * 0.45;
          float luce = clamp(0.45 + (a - b) * 5.0, 0.0, 1.0), neve = smoothstep(1500.0, 2300.0, alt + (a - 0.5) * 1800.0);
          vec3 c = mix(vec3(0.07, 0.075, 0.08), vec3(0.78, 0.80, 0.84), neve) * (uColSole * 0.26 * luce + uAmb * 0.9);
          gl_FragColor = vec4(conAria(c, V, 34000.0 * (1.25 - 0.55 * smoothstep(0.0, 2600.0, alt))), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.cima.frustumCulled=!1,this.cima.renderOrder=4,this.cima.visible=!1,this.gruppo.add(this.terra,this.nubi,this.cima),this.livello(i)}livello(t){let[e,i,n]=t1[t];this.terra.geometry.dispose(),this.terra.geometry=this.nubi.geometry=jb(e,i,n),this.u.uCelle.value.set(i,n)}imposta(t){let e=this.u;e.uTessera.value=t.tessera,e.uRilievo.value=t.rilievo,e.uMareQ.value=t.livelloMare,e.uMare.value.setRGB(t.mare[0],t.mare[1],t.mare[2],Wi),e.uNotte.value=t.notte?1:0,e.uOmbre.value=t.notte?0:t.nubi.coperta*1.15,this.nubi.visible=!!t.mareNubi,this.uN.uForza.value=t.densaNubi||1,this.uN.uRilievo.value=t.densaNubi?70:420}aggiorna(t,e){this.u.uQuotaT.value=t,this.uN.uQuotaT.value=e}distruggi(){this.terra.geometry.dispose(),this.cima.geometry.dispose(),this.cima.material.dispose(),this.mat.dispose(),this.matNubi.dispose(),this.u.uTerraC.value.dispose(),this.u.uTerraN.value.dispose()}};var Ep=`
uniform sampler2D uNubi;
// uv nella cella (0..1, v in gi\xF9), L nel sistema del cartellone. Ritorna luce (x) , luce del cielo (y), opacit\xE0 (z)
vec3 seiLuci(vec2 uv, float cella, vec3 L){
  vec2 a = vec2((clamp(uv.x, 0.004, 0.996) + cella) * 0.25, clamp(uv.y, 0.004, 0.996) / 3.0);
  vec3 p = texture2D(uNubi, a).rgb, n = texture2D(uNubi, a + vec2(0.0, 0.3333333)).rgb; p *= p; n *= n;
  float al = texture2D(uNubi, a + vec2(0.0, 0.6666667)).r;
  vec3 w = L * L;
  float luce = w.x * (L.x > 0.0 ? p.x : p.y) + w.y * (L.y > 0.0 ? p.z : n.x) + w.z * (L.z > 0.0 ? n.y : n.z);
  return vec3(luce, p.z * 0.55 + (p.x + p.y + n.y) * 0.12 + n.x * 0.08, al);
}`,Fa=150,e1=12e3,bp=2e4,lc=4500,ed=1,Xe=()=>(ed=ed*16807%2147483647,ed/2147483647),id=class{constructor(t,e){let i=new is;i.setAttribute("position",new Wt(new Float32Array([-1,-.42,0,1,-.42,0,1,1.58,0,-1,1.58,0]),3)),i.setIndex([0,1,2,0,2,3]),this.aPos=new gi(new Float32Array(Fa*4),4).setUsage(Bn),this.aDat=new gi(new Float32Array(Fa*4),4).setUsage(Bn),i.setAttribute("aPos",this.aPos),i.setAttribute("aDat",this.aDat),i.instanceCount=0,this.u={uTinta:{value:1}},this.mat=new ce({uniforms:Ue(oe(oe({},t),this.u),{uNubi:e.nubi,uRumori:e.rumori}),transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 aPos, aDat; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 1.0);
          C.y *= 0.55; C = normalize(C);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R);
          vP = aPos.xyz + R * position.x * aPos.w + S * position.y * aPos.w * aDat.w;
          vL = vec3(dot(uSole, R) * aDat.y, dot(uSole, S), dot(uSole, C)); vL = normalize(vL);
          vUv = vec2(position.x * 0.5 * aDat.y + 0.5, (1.58 - position.y) * 0.5); vDat = vec4(aDat.x, aDat.z, aPos.w, aPos.x * 0.001);
          vDat.y *= smoothstep(0.9, 2.3, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
          if (vDat.y < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:ri+Ep+`
        uniform sampler2D uRumori; uniform float uTinta; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 k = seiLuci(vUv, vDat.x, vL);
          float bordo = texture2D(uRumori, vUv * 2.3 + vDat.w).b;
          float a = smoothstep(0.0, 1.0, k.z + (bordo - 0.5) * 0.9 * k.z * (1.0 - k.z) * 2.0) * vDat.y;
          if (a < 0.004) discard;
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float cs = max(dot(V, uSole), 0.0);
          float grana = texture2D(uRumori, vUv * vec2(1.1, 0.7) + vDat.w * 0.37 + k.x * 0.06).b;
          float luce = pow(k.x, 1.35) * (0.66 + 0.62 * grana) * (0.95 + 1.7 * pow(cs, 7.0) * (1.0 - k.z * 0.5));
          vec3 col = uColSole * 0.262 * luce * uTinta + uAmb * (0.16 + 0.95 * k.y) * (0.8 + 0.4 * grana) * mix(0.6, 1.0, uTinta) + uLampo * (0.15 + k.y * 1.4);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.mesh=new Zt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.n=0,this.dati=[];for(let n=0;n<Fa;n++)this.dati.push({x:0,y:0,z:0,s:0,c:0,f:1,a:1,h:1,d:0});this.ord=new Uint16Array(Fa),this.base=1300,this.attraversa=0}semina(t,e){ed=77+t.tessera;let i=Math.round((e==="basso"?17:e==="medio"?32:26)*t.nubi.n),n=e==="basso"?1:4;this.n=0,this.u.uTinta.value=t.nubi.tinta;for(let a=0;a<i&&e!=="alto";a++){let o=700+Xe()*1300,l=Xe()<.45?0:Xe()<.5?1:2,c=(Xe()*2-1)*e1,u=lc-Xe()*(bp+lc),d=(Xe()-.5)*260;Math.abs(c)<o+500&&(c=Math.sign(c||1)*(o+500+Xe()*900));for(let h=0;h<n&&this.n<Fa;h++){let f=this.dati[this.n++],p=h===0?1:.38+Xe()*.34;f.x=c+(h?(Xe()*2-1)*o*1.1:0),f.z=u+(h?(Xe()*2-1)*o*.9:0),f.y=d+(h?Xe()*60:0),f.s=o*p,f.c=h?Xe()*3|0:l,f.f=Xe()<.5?-1:1,f.a=1,f.h=.8+Xe()*.45}}let r=e==="basso"?4:12;for(let a=0;a<r&&this.n<Fa;a++){let o=this.dati[this.n++];o.x=(Xe()<.5?-1:1)*(90+Xe()*420),o.y=(Xe()-.5)*240,o.z=400-Xe()*2600,o.s=50+Xe()*110,o.c=3,o.f=Xe()<.5?-1:1,o.a=.34+Xe()*.25,o.h=.6,o.vicino=1}for(let a=0;a<this.n;a++)this.ord[a]=a,this.dati[a].s>200&&(this.dati[a].vicino=0);this.mesh.geometry.instanceCount=this.n}aggiorna(t,e,i,n){let r=this.dati,a=this.ord,o=this.aPos.array,l=this.aDat.array;for(let c=0;c<this.n;c++){let u=r[c];u.z+=t,u.x-=e,u.vicino?u.z>400&&(u.z-=3e3,u.y=(Xe()-.5)*240):u.z>lc&&(u.z-=bp+lc);let d=u.vicino?u.y:u.y+this.base-i,h=u.x-n.x,f=d-n.y,p=u.z-n.z;u.d=h*h+f*f+p*p,u.yy=d}for(let c=1;c<this.n;c++){let u=a[c],d=r[u].d,h=c-1;for(;h>=0&&r[a[h]].d<d;)a[h+1]=a[h],h--;a[h+1]=u}for(let c=0;c<this.n;c++){let u=r[a[c]],d=c*4,h=u.vicino?Math.min(1,(2600+u.z)/700,(400-u.z)/150):Math.min(1,(bp+u.z)/3500,(lc-u.z)/900);o[d]=u.x,o[d+1]=u.yy,o[d+2]=u.z,o[d+3]=u.s,l[d]=u.c,l[d+1]=u.f,l[d+2]=u.a*Math.max(0,h),l[d+3]=u.h}this.aPos.needsUpdate=!0,this.aDat.needsUpdate=!0}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}};var Yg=new pt,Jg=24,Tp=23,wp=22,i1={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n1={5120:127,5121:255,5122:32767,5123:65535,5126:1},Zg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function s1(s){let t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("GLB non valido");let e=t.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,e))),n=28+e,r=(c,u)=>{let d=i.accessors[c],h=i.bufferViews[d.bufferView],f=Zg[d.type],p=i1[d.componentType],v=h.byteStride||f*p.BYTES_PER_ELEMENT,m=n+(h.byteOffset||0)+(d.byteOffset||0),g=v/p.BYTES_PER_ELEMENT,y=new p(s,m,(d.count-1)*g+f);if(!u)return new p(y);let _=new Float32Array(d.count*f),M=d.normalized?1/n1[d.componentType]:1;for(let w=0;w<d.count;w++)for(let b=0;b<f;b++)_[w*f+b]=y[w*g+b]*M;return _},a=[];for(let c of i.nodes){if(c.mesh===void 0)continue;let u=c.translation||[0,0,0],d=c.scale||[1,1,1];for(let h of i.meshes[c.mesh].primitives){let f=new Ht,p=r(h.attributes.POSITION,!0);for(let _=0;_<p.length;_++)p[_]=p[_]*d[_%3]+u[_%3];f.setAttribute("position",new Wt(p,3)),f.setAttribute("normal",new Wt(r(h.attributes.NORMAL,!0),3)),f.setAttribute("uv",new Wt(r(h.attributes.TEXCOORD_0,!0),2));let v=h.attributes.COLOR_0!==void 0?r(h.attributes.COLOR_0,!0):null,m=p.length/3,g=new Float32Array(m),y=v?Zg[i.accessors[h.attributes.COLOR_0].type]:0;for(let _=0;_<m;_++)g[_]=v?v[_*y]:1;f.setAttribute("aOmbra",new Wt(g,1)),f.setIndex(new Wt(r(h.indices),1)),a.push({nome:c.name,geo:f,mat:i.materials[h.material].name,extra:c.extras||{}})}}let o=(i.images||[]).map(c=>{let u=i.bufferViews[c.bufferView];return new Blob([new Uint8Array(s,n+(u.byteOffset||0),u.byteLength)],{type:c.mimeType})}),l=(i.images||[]).map(c=>c.name);return{nodi:a,immagini:o,nomi:l}}var nd=`
attribute float aPezzo; attribute float aOmbra; attribute vec3 aGiro; uniform float uVia[${Jg}]; uniform float uFless, uFlessAs, uFlap, uTremo; varying float vOmbra; varying vec3 vLoc;
vec3 mossa(vec3 p){
  p += aGiro * uFlap;
  float q = max(abs(p.x) - 2.0, 0.0) / 15.0; p.y += (uFless + sign(p.x) * uFlessAs) * q * q + uTremo * q * q * q * (1.0 + 0.3 * sign(p.x)) - 0.10 * uTremo * max(p.z - 1.0, 0.0) * q * q;   // le punte tremano e torcono
  return p;
}`,sd=class{constructor(t,e){this.U=t,this.gruppo=new pi,this.u={uVia:{value:new Float32Array(Jg)},uFless:{value:0},uFlessAs:{value:0},uTremo:{value:0},uFlap:{value:0},uFuliggine:{value:0},uNotteA:{value:0}},this.u.uVia.value[Tp]=1,this.u.uVia.value[wp]=1,this.pezzi=[],this.volanti=[],this.ventole=[],this.dischi=[],this.giri=[1,1],this.angolo=[0,0],this.motoreSx=new A(-5.65,-2.2,1.2),this.motoreDx=new A(5.65,-2.2,1.2),this.emoji={value:Yi(20,20,24)},this.uF={uEmoji:this.emoji,uAcceso:{value:.5},uCabina:{value:new pt(1,.8,.55)}},this.materiali={};let i=r=>{let a=r==="fus"?new sr({color:16777215,roughness:1,metalness:1,clearcoat:0,clearcoatRoughness:.07}):new Es({color:16777215,roughness:1,metalness:1});return a.map=Yi(225,224,218,255,!0),a.roughnessMap=a.metalnessMap=Yi(255,110,0),a.normalMap=null,a.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u,{uLampo:t.uLampo}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+nd).replace("#include <begin_vertex>","vec3 transformed = mossa(position); vOmbra = aOmbra; vLoc = position;").replace("#include <project_vertex>",`#include <project_vertex>
if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vOmbra; varying vec3 vLoc; uniform float uFuliggine, uNotteA; uniform vec3 uLampo;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec2 fq = (vLoc.xy - vec2(-5.65, -1.3)) * vec2(0.55, 0.45); float ful = uFuliggine * exp(-dot(fq, fq)) * smoothstep(-5.5, 1.0, vLoc.z);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.07, 0.06, 0.055), clamp(ful, 0.0, 0.9));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
            // lamiera vera: i pannelli non sono mai perfettamente piani
            normal = normalize(normal + 0.011 * vec3(sin(vLoc.z * 5.9 + sin(vLoc.y * 3.1) * 1.7), sin(vLoc.y * 6.7 + vLoc.z * 1.3), sin(vLoc.z * 3.7 - vLoc.y * 4.3)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
            roughnessFactor = clamp(roughnessFactor + 0.045 * sin(vLoc.z * 1.9 + vLoc.y * 2.7) * sin(vLoc.z * 0.7 - vLoc.y * 4.1), 0.05, 1.0);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
            #ifdef USE_CLEARCOAT
              material.clearcoat *= (1.0 - metalnessFactor) * (1.0 - smoothstep(0.30, 0.62, roughnessFactor)) * smoothstep(0.35, 0.8, vOmbra);   // niente lucido su metallo nudo, sporco e fuliggine
            #endif`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= vOmbra; reflectedLight.indirectSpecular *= vOmbra * vOmbra; reflectedLight.directDiffuse *= 0.35 + 0.65 * vOmbra; reflectedLight.directSpecular *= mix(0.4, 1.0, metalnessFactor); reflectedLight.indirectSpecular *= mix(0.75, 1.0, metalnessFactor);
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uLampo * 0.5 * vOmbra;
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uNotteA * vec3(1.0, 0.93, 0.80) * (smoothstep(2.0, 7.0, vLoc.y) * smoothstep(10.0, 17.0, vLoc.z) * 0.55 + 0.16 * smoothstep(3.0, 0.0, abs(vLoc.z + 1.0) - 4.0) * smoothstep(3.5, 1.9, abs(vLoc.x)));`)},a.customProgramCacheKey=()=>"aereo"+r,this.materiali[r]=a,a};i("fus"),i("ali"),this.ombraMat=new Ts({depthPacking:Ih}),this.ombraMat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+nd).replace("#include <begin_vertex>","vec3 transformed = mossa(position);").replace("#include <project_vertex>",`#include <project_vertex>
if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`)};let n=r=>new ce({uniforms:oe(oe(oe({},t),this.u),this.uF),transparent:!r,depthWrite:r,vertexShader:nd+`varying vec2 vUv; varying vec3 vP, vN, vV;
        void main(){ vec4 w = modelMatrix * vec4(mossa(position), 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vLoc = position; vOmbra = aOmbra;
          vV = transpose(mat3(modelMatrix)) * (cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:ri+(r?`
        uniform sampler2D uEmoji; uniform float uAcceso; uniform vec3 uCabina; varying vec2 vUv; varying vec3 vP, vN, vV, vLoc; varying float vOmbra;
        void main(){
          float ix = floor(vUv.x); vec2 q = vec2(fract(vUv.x), vUv.y); vec3 N = normalize(vN), V = normalize(vP - cameraPosition);
          // la faccia sta mezzo palmo dietro il vetro: si sposta con il punto di vista
          vec3 v = normalize(vV); vec2 par = vec2(v.z, -v.y) / max(abs(v.x), 0.25) * (vLoc.x < 0.0 ? vec2(1.0) : vec2(-1.0, 1.0)) * 0.22;
          vec2 e = (q - 0.5) * vec2(0.94, 1.18) + 0.5 - par * 0.55;
          float posto = ix - 6.0; vec3 dentro = uCabina * uAcceso * (0.07 + 0.20 * smoothstep(1.0, 0.1, q.y + par.y));
          float tenda = fract(sin(ix * 12.9898 + step(0.0, vLoc.x) * 4.1) * 43758.5453);
          if (posto >= 0.0 && posto < 10.0) {
            vec2 c = (vec2(mod(posto, 5.0), floor(posto / 5.0)) + clamp(e, 0.02, 0.98)) * vec2(0.2, 0.5);
            vec4 f = texture2D(uEmoji, c); vec3 fc = pow(f.rgb / max(f.a, 0.001), vec3(2.2));
            float m = step(0.02, e.x) * step(e.x, 0.98) * step(0.02, e.y) * step(e.y, 0.98);
            dentro = mix(dentro, fc * (uAcceso * 1.15 + uAmb * 0.15), f.a * m);
          } else if (q.y < tenda * 1.5 - 0.75) dentro = vec3(0.55, 0.53, 0.48) * (uAmb * 0.8 + uColSole * 0.12 + uAcceso * 0.05);
          float bordo = smoothstep(0.0, 0.10, q.x) * smoothstep(1.0, 0.90, q.x) * smoothstep(0.0, 0.08, q.y) * smoothstep(1.0, 0.92, q.y); dentro *= 0.35 + 0.65 * bordo;
          float F = 0.045 + 0.95 * pow(1.0 - max(-dot(N, V), 0.0), 5.0); vec3 R = reflect(V, N);
          vec3 rif = R.y > 0.0 ? cieloDir(R) : mix(cieloDir(vec3(R.x, 0.02, R.z)), uAmb * 0.25, smoothstep(0.0, -0.3, R.y));
          float sp = pow(max(dot(R, uSole), 0.0), 500.0);
          gl_FragColor = vec4(mix(dentro, rif, min(F, posto >= 0.0 && posto < 10.0 ? 0.22 : 0.8)) + uColSole * sp * 2.0 * bordo * (posto >= 0.0 && posto < 10.0 ? 0.0 : 1.0), 1.0);`:`
        varying vec2 vUv; varying vec3 vP, vN, vV, vLoc; varying float vOmbra;
        void main(){ vec3 N = normalize(vN), V = normalize(vP - cameraPosition); float F = 0.05 + 0.95 * pow(1.0 - max(-dot(N, V), 0.0), 5.0); vec3 R = reflect(V, N);
          vec3 rif = R.y > 0.0 ? cieloDir(R) : uAmb * 0.25; float sp = pow(max(dot(R, uSole), 0.0), 700.0);
          float a = clamp(F + sp, 0.05, 1.0); gl_FragColor = vec4((rif * F + uColSole * sp * 3.0) / a, a);`)+`
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.matFin=n(!0),this.matVetri=n(!1),this.semplice()}semplice(){let t=[],e=(l,c,u,d,h=0,f=0,p=0)=>(l=(l.index,l),l.rotateX(h),l.rotateY(f),l.rotateZ(p),l.translate(c,u,d),t.push(l),l),i=(l,c,u,d,h,f,p,v)=>{let m=new qi(1,1,1,6,1,4),g=m.attributes.position;for(let y=0;y<g.count;y++){let _=g.getX(y)+.5,M=c+(d-c)*_,w=g.getZ(y)+.5;g.setXYZ(y,l+(u-l)*_,f+(p-f)*_+g.getY(y)*v*M*Math.sin(Math.PI*Math.min(1,w*.9+.1)),h*_+w*M)}return m.computeVertexNormals(),m},n=new pn(2,27,8,24);e(n,0,0,.5,Math.PI/2);let r=new Ms(1.9,9,20);e(r,0,.7,17.5,Math.PI/2);for(let l of[1,-1])t.push(i(1.5*l,6.6,16.8*l,1.5,7.9,-1.2,.3,.12)),t[t.length-1].translate(0,0,-5),t.push(i(.5*l,3.8,6.2*l,1.3,3.6,.9,1.5,.1)),t[t.length-1].translate(0,0,14.6),e(new mn(1.1,.8,4.4,20),5.65*l,-2.2,-4.2,-Math.PI/2);let a=i(0,5.6,6,2,4.6,0,0,.1);e(a,0,1.7,12.5,0,0,Math.PI/2);let o=xr(t.map(l=>{let c=l.toNonIndexed();return c.deleteAttribute("uv"),c.setAttribute("uv",new Wt(new Float32Array(c.attributes.position.count*2),2)),c}));this.completa(o,0),this.corpo=new Zt(o,this.materiali.ali),this.gruppo.add(this.corpo),this.pezzi=[]}completa(t,e,i){let n=t.attributes.position.count;t.attributes.aOmbra||t.setAttribute("aOmbra",new Wt(new Float32Array(n).fill(1),1)),t.setAttribute("aPezzo",new Wt(new Float32Array(n).fill(e),1));let r=new Float32Array(n*3);if(i&&i.cerniera){let[a,o]=i.cerniera,l=new A().fromArray(a),c=new A().fromArray(o).sub(l).normalize(),u=new A,d=t.attributes.position;c.x<0&&c.negate();for(let h=0;h<n;h++)u.fromBufferAttribute(d,h).sub(l),u.crossVectors(c,u).toArray(r,h*3)}t.setAttribute("aGiro",new Wt(r,3))}async carica(t,e){let i=await t.scarica("aereo.glb"),n=s1(await i.arrayBuffer());this.immagini=n;let r={fus:[],ali:[]},a=1,o=[];for(let c of n.nodi){if(c.nome==="finestrini"||c.nome==="vetri"){this.completa(c.geo,0);let d=new Zt(c.geo,c.nome==="vetri"?this.matVetri:this.matFin);d.renderOrder=c.nome==="vetri"?9:0,this.gruppo.add(d);continue}if(c.nome.startsWith("ventola")){this.completa(c.geo,0);let d=c.extra.perno,h=new Zt(c.geo,this.materiali.ali);c.geo.translate(-d[0],-d[1],-d[2]),h.position.fromArray(d),this.ventole.push(h),this.gruppo.add(h),this.disco(c.geo,d);continue}let u=0;if(c.nome==="carrello")u=Tp;else if(c.nome.startsWith("scivolo"))u=wp;else if(c.nome.startsWith("pz_")){u=a++,this.completa(c.geo,0);let d=new A().fromArray(c.extra.perno),h=c.geo.clone();h.translate(-d.x,-d.y,-d.z),h.computeBoundingSphere();let f=new Zt(h,this.materiali[c.mat]);f.visible=!1,f.frustumCulled=!1,o.push({nome:c.nome.slice(3),id:u,perno:d,mesh:f,raggio:h.boundingSphere.radius,t:-1,v:new A,w:new A,ordine:c.extra.ordine||99})}this.completa(c.geo,u,c.extra),r[c.mat].push(c.geo)}let l=async(c,u,d,h)=>{let f=n.nomi.indexOf(c);if(f<0)return;let p=await $h(n.immagini[f],{srgb:u,ridotta:e,ripeti:!1,aniso:e?4:8});for(let v of h)d[v]=p;d.needsUpdate=!0};this.vesti=async c=>{let{fus:u,ali:d}=this.materiali;await l("fus_colore",!0,u,["map"]),await l("fus_orm",!1,u,["roughnessMap","metalnessMap"]),await l("ali_colore",!0,d,["map"]),await l("ali_orm",!1,d,["roughnessMap","metalnessMap"]),c||(await l("fus_normale",!1,u,["normalMap"]),await l("ali_normale",!1,d,["normalMap"]))},await this.vesti(e),this.gruppo.remove(this.corpo),this.corpo.geometry.dispose(),this.corpo=new pi;for(let c of["fus","ali"]){let u=xr(r[c].map(h=>h)),d=new Zt(u,this.materiali[c]);d.castShadow=d.receiveShadow=!0,d.customDepthMaterial=this.ombraMat,this.corpo.add(d),r[c].forEach(h=>h.dispose())}this.gruppo.add(this.corpo),o.sort((c,u)=>c.ordine-u.ordine),this.pezzi=o,this.vero=!0}async svale(t){let e=await fetch(t).then(a=>{if(!a.ok)throw new Error("svale");return a.blob()}),i=await $h(e,{srgb:!0,ripeti:!1}),n=new ci(.8,.8*734/564);for(let a=0,o=n.attributes.uv;a<o.count;a++)o.setY(a,1-o.getY(a));let r=new Zt(n,new ji({map:i,transparent:!0,alphaTest:.35,side:Ze,toneMapped:!1,depthWrite:!0}));r.position.set(-.5,.66,-14.02),r.rotation.set(.1,Math.PI+.42,-.34,"YXZ"),r.renderOrder=1,this.capitano=r,this.gruppo.add(r)}facce(t){let e=document.createElement("canvas");e.width=800,e.height=320;let i=e.getContext("2d");i.textAlign="center",i.textBaseline="middle",i.font='118px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';for(let r=0;r<Math.min(10,t.length);r++){let a=t[r],o=r%5*160+80,l=(r/5|0)*160+80;a.stato==="a"?i.fillText(a.e,o,l+10):(i.fillStyle=a.stato==="t"?"#8d8a80":"#6d7f86",i.fillRect(o-78,l-78,156,a.stato==="t"?156:70),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(o-78,l+(a.stato==="t"?66:-16),156,6))}let n=new Qn(e);n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=Bi,this.emoji.value.dispose(),this.emoji.value=n}stacca(t){let e=this.pezzi.find(n=>n.t===-1);if(!e)return null;if(this.u.uVia.value[e.id]=1,e.t=t?-2:0,t)return e;e.mesh.parent==null&&this.radice.add(e.mesh),e.mesh.visible=!0,this.gruppo.updateMatrixWorld(),e.mesh.position.copy(e.perno).applyMatrix4(this.gruppo.matrixWorld),e.mesh.quaternion.copy(this.gruppo.quaternion);let i=Math.sign(e.perno.x||Math.random()-.5);return e.v.set(i*(1.5+Math.random()*3),3.5+Math.random()*3,3),e.w.set(3+Math.random()*4,(Math.random()-.5)*5,(Math.random()-.5)*7),e}quantiPersi(){let t=0;for(let e of this.pezzi)e.t!==-1&&t++;return t}ripara(){for(let t of this.pezzi)t.t=-1,t.mesh.visible=!1,this.u.uVia.value[t.id]=0}disco(t,e){t.computeBoundingBox();let i=t.boundingBox,n=Math.min(i.max.x,i.max.y)*.985,r={uGiri:{value:0},uAmb:this.U.uAmb,uTempo:this.U.uTempo},a=new nr(n*.3,n,48,1);a.rotateY(Math.PI);let o=new Zt(a,new ce({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uGiri, uTempo; uniform vec3 uAmb; varying vec2 vQ; void main(){
        float a = atan(vQ.y, vQ.x), q = length(vQ) / ${n.toFixed(3)}; float s = 0.5 + 0.5 * sin(a * 2.0 + q * 2.6 - uTempo * 7.0) * 0.5 + 0.12 * sin(a * 22.0 + q * 5.0 + uTempo * 3.0);
        vec3 c = uAmb * mix(0.055, 0.22, s) * mix(0.55, 1.15, q); gl_FragColor = vec4(c, smoothstep(0.12, 0.8, uGiri) * 0.82);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.u=r,o.position.set(e[0],e[1],e[2]+i.min.z-.03),o.renderOrder=6,this.dischi.push(o),this.gruppo.add(o)}lucido(t){let e=this.materiali.fus;e.clearcoat=t?.75:0,e.needsUpdate=!0}aggiorna(t,e){for(let i=0;i<2;i++){let n=i===0&&!e.motore?.06:e.rpm;this.giri[i]+=(n-this.giri[i])*Math.min(1,t*.9),this.angolo[i]+=this.giri[i]*t*23,this.ventole[i]&&(this.ventole[i].rotation.z=this.angolo[i]),this.dischi[i]&&(this.dischi[i].u.uGiri.value=this.giri[i],this.dischi[i].visible=this.giri[i]>.12)}for(let i of this.pezzi){if(i.t<0)continue;i.t+=t;let n=i.mesh;i.v.z+=(62-i.v.z)*Math.min(1,t*1.1),i.v.y-=9.8*t,n.position.addScaledVector(i.v,t);let r=Math.min(1,i.t*2);n.rotateX(i.w.x*t*r),n.rotateY(i.w.y*t*r),n.rotateZ(i.w.z*t*r),i.t>6&&(i.t=-2,n.visible=!1)}}sagoma(t,e,i){if(this.nero||(this.nero=new ce({uniforms:this.u,side:Ze,depthTest:!1,depthWrite:!1,vertexShader:nd+"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(mossa(position), 1.0); if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.0); }"}),this.scenaN=new Fi,this.scenaN.matrixWorldAutoUpdate=!1,this.nere=[]),!this.nere.length)for(let a of this.corpo.children){let o=new Zt(a.geometry,this.nero);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.nere.push(o),this.scenaN.add(o)}for(let a of this.nere)a.matrixWorld.copy(this.gruppo.matrixWorld);t.getClearColor(Yg);let n=t.getRenderTarget(),r=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setRenderTarget(e),t.setClearColor(0,1),t.clear(),t.render(this.scenaN,i),t.setRenderTarget(n),t.setClearColor(Yg,1),t.shadowMap.enabled=r}carrello(t){this.u.uVia.value[Tp]=t?0:1}scivoli(t){this.u.uVia.value[wp]=t?0:1}distruggi(){this.gruppo.traverse(t=>{t.geometry&&t.geometry.dispose()});for(let t of this.pezzi)t.mesh.geometry.dispose();for(let t of[...Object.values(this.materiali),this.matFin,this.matVetri,this.ombraMat]){for(let e of["map","normalMap","roughnessMap"])t[e]&&t[e].dispose();t.dispose()}this.capitano&&(this.capitano.material.map.dispose(),this.capitano.material.dispose()),this.emoji.value.dispose()}};var ld=0,Qg=1,Oa=2,cd=3,r1=4,rd=12,ad=class{constructor(t,e,i=260){this.max=i,this.n=0,this.limite=i;let n=a=>new Float32Array(i*a);this.p=n(3),this.v=n(3),this.k=n(6),this.seme=n(1),this.prossima=rd;for(let a=0;a<i;a++)this.k[a*6]=9,this.k[a*6+1]=1,this.seme[a]=Math.random();let r=new is;r.setAttribute("position",new Wt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.aPos=new gi(n(4),4).setUsage(Bn),this.aDat=new gi(n(4),4).setUsage(Bn),this.aCol=new gi(n(3),3).setUsage(Bn),r.setAttribute("aPos",this.aPos),r.setAttribute("aDat",this.aDat),r.setAttribute("aCol",this.aCol),r.instanceCount=0,this.mat=new ce({uniforms:Ue(oe({},t),{uNubi:e.nubi,uRumori:e.rumori,uSuolo:this.uSuolo={value:-1e9}}),transparent:!0,depthWrite:!1,blending:ss,blendSrc:xn,blendDst:rs,blendSrcAlpha:xn,blendDstAlpha:rs,vertexShader:`
        attribute vec4 aPos, aDat; attribute vec3 aCol; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vC; varying vec4 vD; varying float vVic, vSu; uniform float uSuolo;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 0.01);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R); float an = aDat.z * 6.2832 + aDat.x * (aDat.z - 0.5) * 1.6;
          if (aDat.y > 0.5) an = 0.0;
          float c = cos(an), s = sin(an); vec3 R2 = R * c + S * s, S2 = S * c - R * s;
          vec2 al = vec2(1.0);
          if (aDat.y > 0.5 && aDat.y < 1.5) { S2 = vec3(0.0, 0.0, 1.0); R2 = normalize(cross(S2, C)); al = vec2(1.0, 2.9); }   // lingua di fuoco stesa nel vento
          vec3 P = aPos.xyz + (R2 * position.x * al.x + S2 * position.y * al.y) * aPos.w; vSu = (P.y - uSuolo) / (0.3 + aPos.w * 0.35);
          vL = normalize(vec3(dot(uSole, R2), dot(uSole, S2), dot(uSole, C))); vUv = position.xy; vD = aDat; vC = aCol;
          vVic = aDat.y > 2.5 ? 1.0 : smoothstep(0.7, 2.2, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
          if (aDat.y > 3.5) gl_Position.z -= 0.25 * projectionMatrix[2][3] * 0.0 + 0.0004 * gl_Position.w;
          if (aPos.w < 0.001 || vVic < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:ri+Ep+`
        uniform sampler2D uRumori; uniform float uTempo; varying vec2 vUv; varying vec3 vL, vC; varying vec4 vD; varying float vVic, vSu;
        void main(){
          float r = length(vUv), eta = vD.x; vec3 col; float a;
          if (vD.y > 3.5) {                                   // luce con alone
            float g = exp(-r * r * 26.0) * 1.4 + 0.10 * pow(max(0.0, 1.0 - r), 3.0);
            col = vC * g * vD.w; a = 0.0;
          } else if (vD.y > 2.5) {                            // scintilla
            a = smoothstep(1.0, 0.0, r) * (1.0 - eta); col = mix(vec3(9.0, 2.2, 0.3), vec3(14.0, 9.0, 4.0), 1.0 - eta) * a * a * vD.w; a = 0.0;
          } else if (vD.y > 0.5 && vD.y < 1.5) {              // fuoco
            float y = vUv.y * 0.5 + 0.5;                       // 0 = attacco, 1 = punta che si sfrangia
            vec2 q = vec2(vUv.x * 0.085 + vD.z * 7.0, y * 0.16 - uTempo * 1.25 + vD.z * 3.0);
            float n = texture2D(uRumori, q * 0.55).g * 0.55 + texture2D(uRumori, q).b * 0.28 + texture2D(uRumori, q * vec2(2.6, 2.1)).b * 0.17, n2 = texture2D(uRumori, q * 0.35 + 0.4).g - 0.5;
            float x = abs(vUv.x + n2 * 1.5 * y), largo = (0.42 + 0.50 * smoothstep(0.0, 0.25, y)) * (1.0 - 0.70 * y);
            float f = smoothstep(largo, largo * 0.15, x) * smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.35, y);
            f = smoothstep(0.02, 0.85, f * 1.45 - (1.0 - n) * (0.30 + 0.85 * y)); f *= smoothstep(0.0, 0.15, eta) * (1.0 - eta * eta);
            col = (vec3(1.0, 0.16, 0.015) * f + vec3(1.0, 0.42, 0.06) * f * f * 1.8 + vec3(1.0, 0.85, 0.55) * pow(f, 4.0) * (1.6 - y)) * 3.4 * vD.w; a = f * 0.55;
          } else {
            vec3 k = seiLuci(vec2(vUv.x * 0.5 + 0.5, 0.46 - vUv.y * 0.42), 3.0, vL);
            float n = texture2D(uRumori, vUv * 0.13 + vD.z * 5.0).b;
            a = clamp(k.z * 1.25 - eta * eta * 0.5 - n * eta * 0.5, 0.0, 1.0) * smoothstep(0.0, 0.05, eta) * (1.0 - eta) * vD.w * vVic * smoothstep(0.0, 1.0, vSu);      // niente taglio netto contro il suolo
            col = vC * (uColSole * 0.3183 * (0.25 + 0.9 * k.x) + uAmb * (0.35 + 0.8 * k.y) + uLampo * 0.4);
                        col *= a;
          }
          if (a + col.r + col.g + col.b < 0.002) discard;
          // la somma premoltiplicata passa per la curva dei toni con il suo peso
          bool luce = vD.y > 0.5 && vD.y < 1.5 || vD.y > 2.5;      // chi emette si somma, chi copre si pesa
          vec3 base = !luce && a > 0.02 ? col / a : col;
          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(!luce && a > 0.02 ? gl_FragColor.rgb * a : gl_FragColor.rgb, a);
        }`}),this.mesh=new Zt(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}nasci(t,e,i,n,r,a,o,l,c,u,d,h=1,f=1,p=1){let v=this.prossima;this.prossima=v+1>=this.limite?rd:v+1;let m=v*3,g=v*6;this.p[m]=e,this.p[m+1]=i,this.p[m+2]=n,this.v[m]=r,this.v[m+1]=a,this.v[m+2]=o,this.k[g]=0,this.k[g+1]=u,this.k[g+2]=l,this.k[g+3]=c,this.k[g+4]=t,this.k[g+5]=d;let y=this.aCol.array;y[m]=h,y[m+1]=f,y[m+2]=p}luce(t,e,i,n,r,a,o,l,c){let u=t*3,d=t*6,h=this.aCol.array;this.p[u]=e,this.p[u+1]=i,this.p[u+2]=n,this.v[u]=this.v[u+1]=this.v[u+2]=0,this.k[d]=0,this.k[d+1]=1,this.k[d+2]=this.k[d+3]=a>.01?r:0,this.k[d+4]=r1,this.k[d+5]=a,h[u]=o,h[u+1]=l,h[u+2]=c}aggiorna(t,e){this.uSuolo.value=e;let{p:i,v:n,k:r}=this,a=this.aPos.array,o=this.aDat.array;for(let l=0;l<this.max;l++){let c=l*3,u=l*6,d=l*4,h=r[u]/r[u+1];if(l>=this.limite||h>=1){a[d+3]=0;continue}let f=r[u+4];l>=rd&&(r[u]+=t,f===cd?n[c+1]-=9.8*t:f===Oa?n[c+1]-=2*t:n[c+1]+=1.2*t,i[c]+=n[c]*t,i[c+1]+=n[c+1]*t,i[c+2]+=n[c+2]*t,i[c+1]<e+.3&&(i[c+1]=e+.3,n[c+1]=Math.abs(n[c+1])*.2)),a[d]=i[c],a[d+1]=i[c+1],a[d+2]=i[c+2],a[d+3]=r[u+2]+(r[u+3]-r[u+2])*Math.sqrt(h),o[d]=h,o[d+1]=f,o[d+2]=this.seme[l],o[d+3]=r[u+5]}this.aPos.needsUpdate=this.aDat.needsUpdate=this.aCol.needsUpdate=!0,this.mesh.geometry.instanceCount=this.limite}svuota(){for(let t=rd;t<this.max;t++)this.k[t*6]=1e6}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}},od=class{constructor(t){let i=new Float32Array(3360);for(let l=0;l<420;l++){let c=Math.random(),u=Math.random(),d=Math.random();for(let h=0;h<2;h++)i.set([c,u,d,h],(l*2+h)*4)}let n=new Ht;n.setAttribute("position",new Wt(new Float32Array(420*6),3)),n.setAttribute("aP",new Wt(i,4)),this.uP={uVel:{value:new A(0,-9,60)},uForza:{value:0}},this.pioggia=new Ai(n,new ce({uniforms:oe({uTempo:t.uTempo,uAmb:t.uAmb,uLampo:t.uLampo,uColSole:t.uColSole},this.uP),transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP; uniform float uTempo; uniform vec3 uVel; varying float vA;
        void main(){ vec3 B = vec3(46.0, 30.0, 70.0); vec3 p = mod(aP.xyz * B + uVel * uTempo - cameraPosition, B) - B * 0.5 + cameraPosition;
          p += normalize(uVel) * aP.w * 2.3; vA = (1.0 - aP.w) * smoothstep(1.5, 6.0, distance(p, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 uAmb, uLampo, uColSole; uniform float uForza; varying float vA;
        void main(){ gl_FragColor = vec4(uAmb * 1.5 + uColSole * 0.25 + uLampo * 0.6, vA * 0.34 * uForza);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.pioggia.material.defines={},this.pioggia.frustumCulled=!1,this.pioggia.renderOrder=13,this.pioggia.visible=!1,this.NS=26,this.NR=4;let r=this.NS*2*(1+this.NR),a=[];for(let l=0;l<=this.NR;l++)for(let c=0;c<this.NS-1;c++){let u=(l*this.NS+c)*2;a.push(u,u+1,u+2,u+2,u+1,u+3)}let o=new Ht;o.setAttribute("position",new Wt(new Float32Array(r*3),3).setUsage(Bn)),o.setIndex(a),this.uS={uA:{value:0}},this.saetta=new Zt(o,new ce({uniforms:this.uS,transparent:!0,depthWrite:!1,blending:Ps,side:Ze,vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uA; void main(){ gl_FragColor = vec4(vec3(0.78, 0.86, 1.0) * uA, 1.0); }"})),this.saetta.frustumCulled=!1,this.saetta.renderOrder=7,this.saetta.visible=!1,this.forza=0,this.t=0,this.attesa=5}colpo(t,e,i){let n=this.saetta.geometry.attributes.position.array,r=Math.atan2(i.x-t.x,i.z-t.z)+(Math.random()<.5?-1:1)*(.16+Math.random()*.34),a=4200+Math.random()*3e3,o=t.x+Math.sin(r)*a,l=t.z+Math.cos(r)*a,c=Math.cos(r),u=-Math.sin(r),d=0,h=(f,p,v,m,g,y)=>{for(let _=0;_<this.NS;_++){let M=_/(this.NS-1),w=y*(1-M*(f?.95:.4)),b=(f*this.NS+_)*6;if(p+=(Math.random()-.5+m)*120,v-=g/this.NS*(.6+Math.random()*.8),n[b]=o+c*(p-w),n[b+1]=v,n[b+2]=l+u*(p-w),n[b+3]=o+c*(p+w),n[b+4]=v,n[b+5]=l+u*(p+w),!f&&_===5+d*4&&d<this.NR){let x=p,S=v;d++,$g[d]=x,Kg[d]=S}}};h(0,0,1500,0,1500+Math.min(e,1600),8);for(let f=1;f<=this.NR;f++)h(f,$g[f],Kg[f],(f%2?1:-1)*.45,700,3.5);this.saetta.geometry.attributes.position.needsUpdate=!0,this.t=0,this.attiva=!0}aggiorna(t,e){if(!this.attiva)return;this.t+=t;let i=this.t,n=i<.07?1:i<.13?.15:i<.22?.9:Math.max(0,.7-(i-.22)*2.2);e.setRGB(n*.55,n*.66,n*.95,Wi),this.saetta.visible=i<.42,this.uS.uA.value=Math.min(1,n*1.3),i>.6&&(this.attiva=!1,e.setRGB(0,0,0))}distruggi(){for(let t of[this.pioggia,this.saetta])t.geometry.dispose(),t.material.dispose()}},$g=[0,0,0,0,0,0],Kg=[0,0,0,0,0,0];var ye=(s,t,e,i)=>s.set(t,e,i),En=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),jg={inseguimento:{d:10,attacco:.12,f(s,t,e,i,n){let r=En(s/t);return ye(i,-15+9*r,8.6-1.6*r,47-4*r),ye(n,1.2,.6,-9),39}},coda:{d:8,attacco:.25,f(s,t,e,i,n){let r=s/t;return ye(i,17-5*r,4.5+2*r,41),ye(n,-1,.6,-6),40}},ala:{d:9,attacco:.9,f(s,t,e,i,n){let r=En(s/t);return ye(i,-11.2+1.2*r,3.3,15.5-2.5*r),ye(n,-3.6,-.4,-5.5),44}},muso:{d:9,attacco:.8,f(s,t,e,i,n){let r=En(s/t);return ye(i,-6.6+2.8*r,1.9-.3*r,-25.2),ye(n,-.25,.55,-13.5),30}},finestrini:{d:9,attacco:.9,f(s,t,e,i,n){let r=En(s/t);return ye(i,-9.6,1.1,-7.2+2.6*r),ye(n,-1.9,.5,-6.6+2.6*r),33}},davanti:{d:9,attacco:.15,f(s,t,e,i,n){let r=En(s/t);return ye(i,-31+7*r,7.5-4*r,-40+3*r),ye(n,0,.3,-1.5),37}},fianco:{d:9,attacco:.1,f(s,t,e,i,n){let r=s/t;return ye(i,-56,5.5-3*r,9-12*r),ye(n,0,1,1.5),37}},passaggio:{d:7,attacco:0,f(s,t,e,i,n){let r=s/t,a=-95+205*r;return ye(i,-21,-5.5+3*r,a),ye(n,0,.4,Math.max(-6,Math.min(10,a*.3))),46-10*Math.abs(r*2-1)}},sotto:{d:7,attacco:.2,f(s,t,e,i,n){let r=En(s/t);return ye(i,-19,-9.5,-21+7*r),ye(n,0,-.5,0),48}},avaria:{d:9,attacco:.15,f(s,t,e,i,n){let r=En(s/t);return ye(i,-37+4*r,3.5-2*r,-20+12*r),ye(n,.5,-.2,2.5),42}},vetrina:{d:1e9,attacco:.1,fx:.4,fy:-.44,f(s,t,e,i,n){let r=-2.32+Math.sin(s*.05)*.42;return ye(i,Math.sin(r)*60,6+Math.sin(s*.037)*5,Math.cos(r)*60),ye(n,0,.8,1),36}},motore:{d:6,attacco:.85,f(s,t,e,i,n){let r=En(s/t);return ye(i,-15.5+1.5*r,.6,-13.5+2*r),ye(n,-4.6,-1.5,-1.5),42}},avanti:{d:9,attacco:.3,f(s,t,e,i,n){return ye(i,-7,9.5,46),ye(n,-1,1.5,-40),46}},pista:{d:14,attacco:.06,f(s,t,e,i,n){let r=En(e.avvicina);return ye(i,-2.5+2*r,12.5-3.5*r,53-7*r),ye(n,0,-2.5+1*r,-70),40}},rullaggio:{d:60,attacco:0,f(s,t,e,i,n){let r=En(s/9);return ye(i,-25+2*r,-2.7+2.6*r,-33+60*r),ye(n,0,-.1,2-4*r),44}},decolla:{d:60,attacco:0,f(s,t,e,i,n){let r=En(s/7);return ye(i,-27+3*r,-2.95+1.2*r,-33+64*r),ye(n,0,-.1,-1),44-4*r}},mare:{d:1e9,attacco:0,f(s,t,e,i,n){let r=-2.15+s*.035;return ye(i,Math.sin(r)*37,5.2+Math.sin(s*.2),Math.cos(r)*37-2),ye(n,0,.6,-1),44}}},tv=["inseguimento","ala","davanti","finestrini","passaggio","coda","muso","fianco","inseguimento","sotto"],ud=class{constructor(t){this.cam=t,this.t=0,this.i=0,this.nome="davanti",this.p=new A,this.m=new A,this.q=new Ge,this.qi=new Ge,this.sc=0,this.spinta=0,this.fissa=null,this.dopo=null,this.rumore=0,this.su=new A,this.rit=new A,this.quad=0,this.fx=.085,this.fy=.07,this.fov=40,this.larga=1}taglia(t,e){this.fissa&&(t=this.fissa),!(this.nome===t&&!e)&&(this.nome=t,this.t=0,this.cambia=!0,this.stacco=!0)}scossa(t){this.sc=Math.min(1.6,Math.max(this.sc,t))}ok(){this.spinta=1}prossima(){this.i=(this.i+1)%tv.length,this.taglia(tv[this.i],!0)}aggiorna(t,e,i){let n=jg[this.nome];this.t+=t,this.rumore+=t,this.t>n.d&&!this.fissa&&!e.sequenza&&!e.emergenza&&this.prossima();let r=jg[this.nome],a=r.f(Math.min(this.t,r.d),r.d,e,this.p,this.m),o=r.attacco>.5?1.15:r.tele||1.5;this.p.sub(this.m).multiplyScalar(o*.93).add(this.m);let l=2*Math.atan(Math.tan(a*.00872665)/o)*57.29578;this.qi.identity().slerp(i.quaternion,r.attacco);let c=.55+.45*r.attacco;this.p.applyQuaternion(this.qi).addScaledVector(i.position,c),this.m.applyQuaternion(this.qi).addScaledVector(i.position,c),this.larga>1&&this.p.sub(this.m).multiplyScalar(this.larga).add(this.m),this.sc*=Math.exp(-t*2.2),this.spinta*=Math.exp(-t*1.5);let u=this.rumore,d=(this.sc+e.scossa)*(.15+.011*this.p.distanceTo(this.m)),h=this.p.distanceTo(this.m),f=h*.0032*(e.sequenza?1.35:1);this.cambia?this.rit.copy(i.position):this.rit.lerp(i.position,1-Math.exp(-t*2.4)),this.m.addScaledVector(i.position,-.6).addScaledVector(this.rit,.6),this.m.x+=f*(Math.sin(u*2.13)*.9+Math.sin(u*4.71+1.3)*.45+Math.sin(u*9.7+.4)*.16),this.m.y+=f*(Math.sin(u*1.87+2.1)*.8+Math.sin(u*5.33)*.4+Math.sin(u*11.3+2)*.14),this.p.x+=Math.sin(u*.7)*.1+(Math.sin(u*31)+Math.sin(u*47.3))*.13*d,this.p.y+=Math.sin(u*.53+1)*.08+(Math.sin(u*37.1+2)+Math.sin(u*53))*.16*d,this.m.x+=Math.sin(u*29+4)*.1*d,this.m.y+=Math.sin(u*41+1)*.13*d,e.suolo!==null&&this.p.y<e.suolo+1.3&&(this.p.y=e.suolo+1.3);let p=this.cam;p.position.copy(this.p),this.su.set(Math.sin(u*.31)*.006+Math.sin(u*33)*.01*d,1,0).applyQuaternion(this.qi.slerp(i.quaternion,0)),p.up.copy(this.su),p.lookAt(this.m);let v=l*(1-this.spinta*.05)*(e.emergenza==="turbolenza"?1.04:1);(Math.abs(v-p.fov)>.001||this.cambia)&&(p.fov=v,this.cambia=!1,p.updateProjectionMatrix(),p.projectionMatrix.elements[8]-=r.fx===void 0?this.fx:r.fx,p.projectionMatrix.elements[9]-=r.fy===void 0?this.fy:r.fy,p.projectionMatrixInverse.copy(p.projectionMatrix).invert())}};var a1="varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",hd=class{constructor(t,e){this.R=e,this.U=t,this.attivo=!1,this.pronto=!1,this.rt=null,this.k=0,this.w=640,this.h=360,this.fot=0;let i=new Ht;i.setAttribute("position",new Wt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.u={uRumore:{value:null},uInv:{value:new Bt},uCam:{value:new A},uScorriN:{value:new A},uBase:{value:1e3},uSpes:{value:1300},uCoperta:{value:.5},uFot:{value:0},uStoria:{value:null},uPrima:{value:new Bt},uPeso:{value:0},uTinta:{value:1},uTerraY:{value:-1500}},this.mat=new ce({uniforms:oe(oe({},t),this.u),depthTest:!1,depthWrite:!1,vertexShader:a1,fragmentShader:ri+`
        precision highp sampler3D;
        uniform sampler3D uRumore; uniform sampler2D uStoria; uniform mat4 uInv, uPrima; uniform vec3 uCam, uScorriN; uniform float uBase, uSpes, uCoperta, uFot, uPeso, uTinta, uTerraY; varying vec2 vU;
        float copre(vec2 m){ float a = texture(uRumore, vec3(m / 19000.0, 0.13)).r, b = texture(uRumore, vec3(m.yx / 7300.0, 0.61)).r; return smoothstep(0.66 - uCoperta * 0.42, 0.98 - uCoperta * 0.30, a * 0.55 + b * 0.55); }
        float densita(vec3 p, float fine){
          float h = (p.y - uBase) / uSpes; if (h < 0.0 || h > 1.0) return 0.0; vec3 q = p + uScorriN;
          float c = copre(q.xz); if (c < 0.02) return 0.0;
          float prof = smoothstep(0.0, 0.09, h) * smoothstep(0.30 + 0.70 * c, 0.05 + 0.35 * c, h);   // base piatta, cima secondo la copertura
          float f = texture(uRumore, q / 3100.0).r * 0.62 + texture(uRumore, q.zxy / 1150.0).r * 0.38; float d = clamp((c * prof * 1.5 - (1.0 - f) * 1.45) * 2.2, 0.0, 1.0);
          if (fine > 0.5 && d > 0.0) { float w = texture(uRumore, q / 560.0).g; float w2 = texture(uRumore, q.yzx / 210.0).g; d = clamp(d - ((1.0 - w) * 0.62 + (1.0 - w2) * 0.30) * (1.0 - d * 0.75), 0.0, 1.0); }
          return d * smoothstep(0.0, 0.25, h + 0.1);
        }
        float hg(float c, float g){ float a = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (a * sqrt(a)) * 0.0796; }
        void main(){
          vec4 v = uInv * vec4(vU, 1.0, 1.0); vec3 D = normalize(v.xyz / v.w - uCam);
          float yA = (uBase - uCam.y) / D.y, yB = (uBase + uSpes - uCam.y) / D.y; float t0 = max(min(yA, yB), 0.0), t1 = min(max(yA, yB), 26000.0);
          bool dentro = uCam.y > uBase && uCam.y < uBase + uSpes; if (dentro) t0 = 0.0;
          if (D.y < 0.0) t1 = min(t1, (uTerraY - uCam.y) / D.y);
          t0 = max(t0, 90.0); vec3 L = vec3(0.0); float T = 1.0, dist = 0.0, pesoD = 0.0;
          if (t1 > t0) {
            float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(uFot, 64.0), vec2(0.06711056, 0.00583715))));
            float cs = dot(D, uSole), fase = mix(hg(cs, 0.72), hg(cs, -0.22), 0.55) * 1.0, faseM = mix(hg(cs, 0.35), 0.0796, 0.5);
            float passo = clamp((t1 - t0) / 46.0, 42.0, 260.0), t = t0 + passo * jit;
            vec3 cA = uAmb * 1.05 + uLampo * 1.1, cB = uAmb * 0.42 + uLampo * 0.5;
            for (int i = 0; i < 64; i++) {
              if (t > t1 || T < 0.02) break; vec3 p = uCam + D * t; float d = densita(p, 1.0);
              if (d > 0.004) {
                float od = 0.0, s = 65.0; vec3 q = p; for (int j = 0; j < 4; j++) { q += uSole * s; od += densita(q, j < 1 ? 1.0 : 0.0) * s; s *= 1.9; }
                float e = od * 0.030, beer = exp(-e), polv = 1.0 - exp(-d * 9.0 - 0.35);
                float sole = (beer * fase * 1.25 + exp(-e * 0.28) * faseM * 0.95 + exp(-e * 0.07) * 0.0796 * 0.42) * mix(polv, 1.0, 0.35) * 2.35;
                float h = clamp((p.y - uBase) / uSpes, 0.0, 1.0); vec3 S = uColSole * sole * uTinta + mix(cB, cA, sqrt(h)) * mix(1.0, 0.55, d);
                float k = exp(-d * 0.030 * passo); S = conAria(S, D, t); L += T * (1.0 - k) * S; dist += T * (1.0 - k) * t; pesoD += T * (1.0 - k); T *= k; t += passo;
              } else t += passo * 1.55;
              passo = max(passo, t * 0.011);
            }
          }
          float a = (1.0 - T) * smoothstep(26000.0, 17000.0, pesoD > 0.0 ? dist / pesoD : 0.0); L *= a / max(1.0 - T, 1e-3);
          vec4 ora = vec4(L, a); float dd = pesoD > 0.01 ? dist / pesoD : 9000.0;
          vec4 pr = uPrima * vec4(uCam + D * dd, 1.0); vec2 su = pr.xy / pr.w * 0.5 + 0.5; float k = uPeso * step(0.0, pr.w) * step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
          gl_FragColor = mix(ora, texture2D(uStoria, su), k);
        }`}),this.scena=new Fi;let n=new Zt(i,this.mat);n.frustumCulled=!1,this.scena.add(n),this.camera=new vn,this.uq={uT:{value:null},uPx:{value:new tt(1/640,1/360)},uZ:{value:.99}},this.quadro=new Zt(i,new ce({uniforms:this.uq,transparent:!0,depthWrite:!1,blending:ss,blendSrc:xn,blendDst:rs,vertexShader:"uniform float uZ; varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, uZ, 1.0); }",fragmentShader:`uniform sampler2D uT; uniform vec2 uPx; varying vec2 vU; void main(){
        vec4 c = texture2D(uT, vU) * 0.4 + 0.15 * (texture2D(uT, vU + uPx * vec2(0.9, 0.4)) + texture2D(uT, vU + uPx * vec2(-0.4, 0.9)) + texture2D(uT, vU - uPx * vec2(0.9, 0.4)) + texture2D(uT, vU + uPx * vec2(0.4, -0.9)));
        if (c.a < 0.003) discard; gl_FragColor = vec4(c.rgb / c.a, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`})),this.quadro.frustumCulled=!1,this.quadro.renderOrder=7,this.quadro.visible=!1,this.vp=new Bt,this.scorriP=new A,this.pos=new A}async prepara(t){if(this.pronto)return;let e=await t.scarica("rumore3d.webp"),i=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let a=r.getImageData(0,0,512,512).data,o=new Uint8Array(4096*64*2);for(let c=0;c<64;c++)for(let u=0;u<64;u++)for(let d=0;d<64;d++){let h=(((c>>3)*64+u)*512+(c&7)*64+d)*4,f=(c*4096+u*64+d)*2;o[f]=a[h],o[f+1]=a[h+1]}let l=new Jn(o,64,64,64);l.format=Mn,l.type=xi,l.minFilter=l.magFilter=le,l.wrapS=l.wrapT=l.wrapR=Qi,l.unpackAlignment=1,l.needsUpdate=!0,this.u.uRumore.value=l,this.pronto=!0,this.attiva(this.attivo),this.misura(this.W||1280,this.H||720),this.attivo&&this.R.compile(this.scena,this.camera)}attiva(t){this.attivo=t,this.quadro.visible=t&&this.pronto,!t&&this.rt?(this.rt.forEach(e=>e.dispose()),this.rt=null):t&&this.pronto&&this.misura(this.W||1280,this.H||720)}misura(t,e){if(this.W=t,this.H=e,!this.attivo||!this.pronto)return;let i=Math.max(32,Math.round(t/2.6)),n=Math.max(18,Math.round(e/2.6));this.rt?this.rt.forEach(r=>r.setSize(i,n)):this.rt=[0,1].map(()=>new De(i,n,{type:Qe,depthBuffer:!1,minFilter:le,magFilter:le})),this.uq.uPx.value.set(1/i,1/n),this.fresco=!0}imposta(t){this.u.uCoperta.value=t.nubi.coperta,this.u.uTinta.value=t.nubi.tinta,this.fresco=!0}taglio(){this.fresco=!0}aggiorna(t,e,i,n,r){if(!this.quadro.visible)return;let a=this.u;a.uBase.value=r-150-i,a.uTerraY.value=-i,a.uScorriN.value.set(n.x,i,n.y)}disegna(t){if(!this.quadro.visible||!this.rt)return;let e=this.u,i=this.R,n=this.rt[this.k],r=this.rt[1-this.k];this.k=1-this.k,e.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),e.uCam.value.copy(t.position),this.pos.copy(e.uScorriN.value).sub(this.scorriP),e.uPrima.value.copy(this.vp).multiply(o1.makeTranslation(this.pos.x,this.pos.y,this.pos.z)),this.scorriP.copy(e.uScorriN.value),e.uPeso.value=this.fresco?0:.86,e.uStoria.value=n.texture,e.uFot.value=this.fot++,this.fresco=!1;let a=i.getRenderTarget();i.setRenderTarget(r),i.render(this.scena,this.camera),i.setRenderTarget(a),this.uq.uT.value=r.texture,this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let o=t.projectionMatrix.elements;this.uq.uZ.value=(-260*o[10]+o[14])/260}distruggi(){this.rt&&this.rt.forEach(t=>t.dispose()),this.u.uRumore.value&&this.u.uRumore.value.dispose(),this.mat.dispose(),this.quadro.material.dispose(),this.quadro.geometry.dispose()}},o1=new Bt;var Cp={basso:{righe:540,ombre:!1,particelle:90},medio:{righe:720,ombre:!0,particelle:190},alto:{righe:1080,ombre:!0,particelle:260}},Ap=["basso","medio","alto"],Rp=[1,.85,.72,.6],dd=class{constructor({scegli:t,cambia:e,scala:i}){this.cambia=e,this.suScala=i,this.fps=60,this.auto=t==="auto",this.i=this.auto?0:Math.max(0,Ap.indexOf(t)),this.s=0,this.tetto=2,this.meta=!1,this.n=0,this.t=0,this.lenti=0,this.attesa=800,this.occupato=!1,this.buone=0}scegli(t){this.auto=t==="auto",this.tetto=2,this.meta=!1,this.s=0,this.suScala(1),this.vai(this.auto?0:Math.max(0,Ap.indexOf(t)))}async vai(t){this.occupato=!0,this.i=t;try{await this.cambia(Ap[t])}finally{this.occupato=!1,this.riparti()}}riparti(){this.n=this.t=this.lenti=0,this.attesa=800}misura(t){if(t>1e3){this.riparti();return}if(this.fps+=(1e3/Math.max(t,4)-this.fps)*.06,this.attesa>0){this.attesa-=t;return}if(this.n++,this.t+=t,t>40&&this.lenti++,this.t<3e3||this.occupato)return;let e=this.n*1e3/this.t,i=this.lenti/this.n;if(this.n=this.t=this.lenti=0,e<27.5||i>.25&&!this.meta){this.buone=0,this.auto&&this.i>0?(this.tetto=this.i-1,this.s=0,this.meta=!1,this.suScala(1),this.vai(this.i-1)):this.s<Rp.length-1&&(this.s++,this.meta=!1,this.suScala(Rp[this.s]),this.attesa=400);return}if(!this.meta&&e<50&&e>33){this.meta=!0,this.attesa=400;return}this.auto&&!this.meta&&e>54&&i<.03&&++this.buone>=(this.i===0?1:2)&&(this.buone=0,this.s>0?(this.s--,this.suScala(Rp[this.s]),this.attesa=400):this.i<this.tetto&&this.vai(this.i+1))}};se.tonemapping_pars_fragment=se.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 pellicola(vec3 x){ x *= 0.72; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 CustomToneMapping(vec3 color){
  vec3 c = max(color * toneMappingExposure, 0.0); float m = max(c.r, max(c.g, max(c.b, 1e-4)));
  vec3 o = mix(pellicola(c), c / m * pellicola(vec3(m)).x, 0.42); float l = dot(o, vec3(0.2126, 0.7152, 0.0722));
  o = mix(vec3(l), o, 1.10); o *= mix(vec3(0.92, 0.985, 1.10), vec3(1.0), smoothstep(0.02, 0.45, l));
  return clamp(o, 0.0, 1.0);
}`);var ai=(s,t,e)=>Math.min(e,Math.max(t,s)),fd=s=>s-Math.floor(s),l1=[[650,2500,1500],[520,2100,1650],[3350,4700,3e3],[520,1500,1750],[600,2200,1350]];async function c1({canvas:s,qualita:t="auto",base:e="assets/volo/",onLivello:i=()=>{},debug:n=null}){let r=s.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!(n&&n.foto)});if(!r)throw new Error("WebGL 2 non disponibile");let a=new rc({canvas:s,context:r,antialias:!0});a.outputColorSpace=qe,a.toneMapping=n&&n.toni?zi[n.toni]:ya,a.shadowMap.type=Rs,a.info.autoReset=!1,a.setClearColor(8952234),n&&n.controlli||(a.debug.checkShaderErrors=!1);let o=new Fi,l=new He(40,16/9,.5,14e4),c=new Jh(e),u={uLut:{value:Yi(120,150,190)},uSole:{value:new A(0,1,0)},uSoleH:{value:new tt(0,-1)},uColSole:{value:new pt(1,1,1)},uAmb:{value:new pt(1,1,1)},uNeb:{value:new A},uLampo:{value:new pt(0,0,0)},uTempo:{value:0},uScorri:{value:new tt}},d={rumori:{value:Yi(128,110,128)},onde:{value:Yi(128,128,128)},nubi:{value:Yi(0,0,0)}},h=new De(512,512,{depthBuffer:!1,minFilter:le,magFilter:le}),f={uSagoma:{value:h.texture},uSagomaM:{value:new Bt},uSagomaK:{value:0},uSagomaR:{value:1},uSpec:{value:null},uSpecM:{value:new Bt},uSpecK:{value:0},uBagnato:{value:0}},p=new Kh(f),v=new es(-25,25,25,-25,1,400),m=Hg(u,d);o.add(m);let g=new td(u,d,"basso",f);o.add(g.gruppo);let y=new id(u,d);o.add(y.mesh);let _=new sd(u,d);_.radice=o,o.add(_.gruppo);let M=new ad(u,d);o.add(M.mesh);let w=new od(u);o.add(w.pioggia,w.saetta);let b=new Qh(u,d,f);o.add(b.gruppo);let x=new jh(u,d);o.add(x.gruppo);let S=new hd(u,a);o.add(S.quadro);let P=new ud(l),R=new qh(a),L=new cr(16777215,1);o.add(L,L.target),L.shadow.mapSize.set(1024,1024);let O=L.shadow.camera;O.left=O.bottom=-24,O.right=O.top=24,O.near=10,O.far=130,L.shadow.bias=-6e-4,L.shadow.normalBias=.05;let U=new or(16777215,4210752,0);o.add(U);let z={uA:{value:0},uC:{value:new pt(1,1,1)}},k=new Zt(m.geometry,new ce({uniforms:z,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float uA; uniform vec3 uC; varying vec2 vU; void main(){ gl_FragColor = vec4(uC * (1.0 - 0.10 * vU.y * vU.y), uA);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));k.frustumCulled=!1,k.renderOrder=100,k.visible=!1,o.add(k);let $=new vr(a),V=null,j=new Fi,X=new ce({side:ui,uniforms:Ue(oe({},u),{uTerraCol:{value:new pt},uTerraC:g.u.uTerraC,uRumori:d.rumori,uCop:{value:.5},uNt:{value:0}}),vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); }",fragmentShader:ri+`uniform vec3 uTerraCol; uniform sampler2D uTerraC, uRumori; uniform float uCop, uNt; varying vec3 vD; void main(){ vec3 d = normalize(vD);
      // nella luce d'ambiente ci sono anche le nuvole e il terreno vero della tratta: i riflessi sulla lamiera diventano credibili
      vec3 c = cieloDir(d); float cs = max(dot(d, uSole), 0.0); c += uColSole * (pow(cs, 60.0) * 0.02 + pow(cs, 900.0) * 1.5);
      if (d.y > 0.0) { vec2 q = d.xz / (d.y + 0.22) * 0.16; float n = texture2D(uRumori, q).g * 0.65 + texture2D(uRumori, q * 3.1).b * 0.35, k = smoothstep(0.70 - uCop * 0.35, 0.84 - uCop * 0.25, n) * smoothstep(0.0, 0.10, d.y) * (1.0 - 0.5 * d.y); c = mix(c, uColSole * (0.10 + 0.16 * smoothstep(0.5, 0.8, n) + 0.25 * pow(cs, 6.0)) + uAmb * 0.8, k * 0.85); }
      vec3 ter = uTerraCol; if (uNt < 0.5 && d.y < -0.02) { vec3 t = textureLod(uTerraC, d.xz / -d.y * 0.10, 4.0).rgb; ter = t * (uColSole * max(uSole.y, 0.05) * 0.3183 + uAmb); }
      c = mix(c, mix(cieloDir(vec3(d.x, 0.02, d.z)), ter, smoothstep(0.0, 0.5, -d.y)), smoothstep(0.03, -0.03, d.y)); gl_FragColor = vec4(c, 1.0); }`}),it=new Zt(new In(10,24,16),X);j.add(it);let B={fase:"lobby",quota:.7,danno:0,motore:!0,emergenza:null,allinea:0,avvicina:0,rollio:0,rpm:1,scossa:0,sequenza:null,suolo:null,t:0,seqT:0},I={q:.7,danno:0,roll:0,rollV:0,pitch:0,alt:1500,allinea:0,avv:0,salita:0,spinta:0,emT:0,emPrima:null,vel:190,pz:0,fumoR:0,fuocoR:0,lampT:4,veloT:-1,veloDur:1,veloFa:null,passaT:14,distPista:0,ruote:!1},Ft=-1,Z=0,ht=null,Et=!0,Vt=!0,ct=!1,Dt=0,Me=0,Lt="basso",re=1,me=0,nt=0,mt=!1,dt=!1,Ct=new Ui(0,0,0,"YXZ"),xt=new A,Xt=new A,kt=new pt,Kt={},ge={costa:[.1,.13,.12],campi:[.17,.17,.08],alpi:[.5,.48,.5],citta:[.02,.018,.015]},he={c:""};function F(q){let ft=Xh[q];Ft=q,Object.assign(Kt,ft);let It=zg(ft);ht&&ht.lut.dispose(),ht=It,u.uLut.value=It.lut,u.uSole.value.copy(It.sole),u.uSoleH.value.set(It.sole.x,It.sole.z).normalize(),u.uColSole.value.copy(It.coloreSole),u.uAmb.value.copy(It.ambiente),u.uNeb.value.fromArray(ft.neb),a.toneMappingExposure=ft.esposizione,L.color.copy(It.coloreSole),L.intensity=1;let qt=ge[ft.terra];kt.setRGB(qt[0],qt[1],qt[2],Wi);let de=Math.max(It.sole.y,.05);X.uniforms.uTerraCol.value.setRGB(qt[0]*(It.coloreSole.r*de/Math.PI+It.ambiente.r),qt[1]*(It.coloreSole.g*de/Math.PI+It.ambiente.g),qt[2]*(It.coloreSole.b*de/Math.PI+It.ambiente.b),Wi),U.color.copy(It.ambiente),U.groundColor.copy(X.uniforms.uTerraCol.value),U.intensity=Math.PI*(ft.notte?1.3:.45),m.material.uniforms.uCirri.value=ft.cirri,z.uC.value.copy(It.ambiente).multiplyScalar(.9).lerp(ue.copy(It.coloreSole).multiplyScalar(.1),.5),g.imposta(ft),g.cima.visible=!!ft.cime,y.semina(ft,Lt),S.imposta(ft),I.nebbia=ft.nebbia||0,w.pioggia.visible=!!ft.pioggia,_.u.uNotteA.value=ft.notte?.16:0,_.uF.uAcceso.value=.62/ft.esposizione;let ne=we();he.c!==ft.terra+ne&&(he.c=ft.terra+ne,Promise.resolve(c.in(g.u.uTerraC,`terra_${ft.terra}.webp`,{srgb:!ft.notte,ridotta:ne,aniso:ne?2:8})).then(()=>{Et&&Ft===q&&Be()}).catch(()=>{}),c.in(g.u.uTerraN,`terra_${ft.terra}_n.webp`,{aniso:ne?1:4})),X.uniforms.uCop.value=ft.mareNubi>1e3?.15:ft.nubi.coperta,X.uniforms.uNt.value=ft.notte?1:0,f.uBagnato.value=ft.bagnato||0,Be()}function Be(){let q=V;V=$.fromScene(j,0,.1,50),o.environment=V.texture,q&&q.dispose()}let ue=new pt,we=()=>Lt==="basso";function ut(q,ft,It=1){if(I.veloFa){let qt=I.veloFa;I.veloFa=null,qt()}I.veloT=0,I.veloDur=q,I.veloFa=ft||null,I.veloMax=It}function Ie(q){Lt=q;let ft=Cp[q];_.materiali.fus&&_.lucido(q!=="basso");let It=q==="alto"?2048:1024;L.shadow.mapSize.x!==It&&(L.shadow.mapSize.set(It,It),L.shadow.map&&(L.shadow.map.dispose(),L.shadow.map=null)),L.shadow.radius=q==="alto"?2.6:1.8,L.castShadow=ft.ombre,a.shadowMap.enabled=ft.ombre,g.livello(q),M.limite=ft.particelle,S.attiva(q==="alto"),Ft>=0&&y.semina(Xh[Ft],q),P.larga=1,H()}async function Jt(q){if(q==="basso"||he.pieno)return;he.pieno=!0;let ft=Xh[Ft];he.c=ft.terra+!1,await c.in(g.u.uTerraC,`terra_${ft.terra}.webp`,{srgb:!ft.notte,aniso:8}),_.vesti&&await _.vesti(!1).catch(()=>{})}let jt=r.getExtension("KHR_parallel_shader_compile"),C=()=>jt?a.compileAsync(o,l):Promise.resolve(a.compile(o,l)),E=new dd({scegli:t,async cambia(q){if(q!=="basso"&&(await Jt(q),q==="alto"&&await S.prepara(c)),!!Et){Ie(q);try{await C()}catch(ft){}i(q)}},scala(q){re=q,H()}});function H(){let q=s.clientWidth||s.width||1280,ft=s.clientHeight||s.height||720,It=Cp[Lt],qt=Math.min(window.devicePixelRatio||1,2),de=Math.min(qt,It.righe/ft,It.righe*16/9/q*1.1)*re,ne=Math.max(64,Math.round(q*de)),be=Math.max(36,Math.round(ft*de));ne===me&&be===nt||(me=ne,nt=be,a.setPixelRatio(1),a.setSize(ne,be,!1),l.aspect=q/ft,P.larga=Math.max(1,1.45/l.aspect),P.cambia=!0,S.misura(ne,be),Lt!=="basso"&&R.misura(ne,be,Lt),p.misura(ne,be,Lt==="alto"?.5:Lt==="medio"?.3:0))}let at=["ala","motore","coda","inseguimento"];function et(q){if(!(ct||!Et))if(q==="ok")I.spinta=Math.min(1.4,I.spinta+1),P.ok();else if(q==="errore")P.scossa(.55),I.spinta=Math.max(-1,I.spinta-.7),I.rollV+=(Math.random()-.5)*.5;else if(q==="pezzo"){let ft=_.stacca();if(P.scossa(1.1),I.rollV+=(Math.random()<.5?-1:1)*.55,ft){let It=ft.mesh.position;for(let qt=0;qt<12;qt++)M.nasci(cd,It.x,It.y,It.z,(Math.random()-.5)*9,2+Math.random()*7,18+Math.random()*30,.1,.03,.5+Math.random()*.6,1);for(let qt=0;qt<5;qt++)M.nasci(ld,It.x,It.y,It.z,(Math.random()-.5)*3,Math.random()*2,25+Math.random()*20,.5,3.5,.9,.5,.35,.33,.31);!B.sequenza&&!B.emergenza&&P.taglia(ft.perno.z>8?"coda":ft.perno.x<-1?ft.perno.z<-6?"davanti":"ala":"inseguimento",!0)}}else q==="fulmine"?(Ft===3||Kt.pioggia,w.colpo(l.position,I.alt,P.m),P.scossa(.3)):q==="salto"?(x.paracadute(_.gruppo.position),B.sequenza||P.taglia("coda",!0)):q==="decollo"?ut(.9,()=>{lt("decollo")}):q==="atterrato"?lt("atterrato"):q==="schianto"&&ut(1.1,()=>lt("schianto"))}function lt(q){B.sequenza=q,B.seqT=0,dt=q==="schianto",M.svuota(),_.carrello(q==="decollo"||q==="atterraggio"||q==="atterrato"),_.scivoli(q==="schianto"),g.u.uSoloMare.value=dt?1:0,I.rollV=0,(q==="decollo"||q==="atterraggio")&&(b.posa(u.uScorri.value.x,u.uScorri.value.y-2600),b.gruppo.visible=!0,g.u.uPista.value.set(b.x,b.z-1100,1,0)),q==="decollo"&&(I.distPista=-250,I.vel=42,P.taglia("decolla",!0)),q==="atterraggio"&&(I.allinea=B.allinea,I.avv=0,P.taglia("pista",!0)),q==="atterrato"&&(b.gruppo.visible||(b.posa(u.uScorri.value.x,u.uScorri.value.y-2600),b.gruppo.visible=!0,g.u.uPista.value.set(b.x,b.z-1100,1,0)),I.distPista=-300,I.vel=74,I.sbuffo=0,P.taglia("rullaggio",!0),P.scossa(.9)),q==="schianto"&&(I.vel=0,b.gruppo.visible=!1,g.u.uPista.value.z=0,P.taglia("mare",!0),P.scossa(1),I.sbuffo=0,g.nubi.visible=!1),q||(g.nubi.visible=!!Kt.mareNubi,b.gruppo.visible=!1,g.u.uPista.value.z=0,P.taglia("davanti",!0))}function vt(q){if(q=ai(q|0,0,4),!(q===Z&&Ft===q)){if(Z=q,!mt){F(q);return}ut(1.8,()=>{Ft!==Z&&F(Z),B.sequenza&&lt(null)})}}function Q(q){for(let It in q)It in B&&q[It]!==void 0&&(B[It]=q[It]);let ft=B.fase==="lobby"||B.fase==="intro";B.motore=ft||!q.motore,ft&&(B.danno=0),ft!==I.vetrina&&(I.vetrina=ft,B.sequenza||P.taglia(ft?"vetrina":"davanti",!0)),B.fase==="atterraggio"&&B.sequenza!=="atterraggio"&&B.sequenza!=="atterrato"&&B.sequenza!=="schianto"&&!I.inArrivo&&(I.inArrivo=!0,mt&&!(n&&n.fermo)?ut(1,()=>lt("atterraggio")):lt("atterraggio")),B.fase!=="atterraggio"&&B.fase!=="fine"&&(I.inArrivo=!1),(B.fase==="volo"||B.fase==="lobby"||B.fase==="scalo")&&(B.sequenza==="atterrato"||B.sequenza==="schianto"||B.sequenza==="atterraggio")&&(_.ripara(),ut(1,()=>lt(null))),ft&&_.quantiPersi()&&_.ripara()}function K(q){B.t+=q,B.seqT+=q,u.uTempo.value=B.t;let ft=(Fe,T,N)=>Fe+(T-Fe)*(1-Math.exp(-q*N));I.q=ft(I.q,B.quota,.8),I.danno=ft(I.danno,B.danno,1.2),I.spinta*=Math.exp(-q*.9);let It=l1[Ft],qt=B.sequenza,de=u.uScorri.value,ne=B.emergenza;ne!==I.emPrima&&(I.emPrima=ne,I.emT=0,gt(ne)),I.emT+=q;let be,fe=0,hi=B.rollio*.5,Hi=0,Zi=null,Ji=ne==="turbolenza"?1:0;if(B.scossa=ft(B.scossa,Ji*.9+I.danno*I.danno*.2+(B.motore?0:.1)+(Ft===3&&!qt?.05:0),3),qt==="decollo"){I.vel=Math.min(92,I.vel+q*15);let Fe=Math.max(0,B.seqT-2.3);I.distPista-=I.vel*q,I.alt=4.02+Fe*Fe*6.5,Hi=Fe>0||B.seqT>1.9?.2:0,Zi=-I.alt,B.seqT>4&&_.carrello(!1),B.seqT>6.4&&I.veloT<0&&ut(1.4,()=>lt(null)),be=I.vel*q}else if(qt==="atterraggio"){I.avv=ft(I.avv,B.avvicina,6),I.allinea=ft(I.allinea,B.allinea,3.5);let Fe=I.avv,T=2500*(1-Fe)-300*Fe,N=I.distPista;I.distPista=T,be=Math.max(0,N-T);let Y=1-Fe;I.alt=4.02+168*Math.pow(Y,1.12),Hi=-.035+.11*ai((Fe-.82)/.18,0,1),Zi=-I.alt,B.scossa=Math.max(B.scossa,.12),hi+=Math.sin(B.t*1.3)*.05*Y}else if(qt==="atterrato")I.vel=Math.max(0,I.vel-q*(I.vel>12?8.5:3)),I.distPista-=I.vel*q,be=I.vel*q,I.alt=4.02,Zi=-4.02,hi=0,Hi=.055*ai(1-(B.seqT-.8)/1.5,0,1),B.scossa=Math.max(B.scossa,I.vel*.006),I.allinea=ft(I.allinea,0,.6);else if(qt==="schianto")be=0,I.alt=.95,Zi=-.95,hi=Math.sin(B.t*.8)*.022+.03,Hi=-.02+Math.sin(B.t*.63)*.014,B.scossa=0;else{I.vel=ft(I.vel,190,1),be=I.vel*q;let Fe=It[0]+(It[1]-It[0])*ai(I.q,0,1),T=I.alt;I.alt=I.altPrima===void 0?Fe:ft(I.alt,Fe,1),I.altPrima=1,I.salita=ft(I.salita,ai((I.alt-T)/Math.max(q,.001)/90,-1,1),1.5),Hi=.035+I.salita*.1+I.spinta*.035-I.danno*.03,hi+=Math.sin(B.t*.37)*.035+Math.sin(B.t*.9)*.05*I.danno+(B.motore?0:-.1),fe=Math.sin(I.roll)*26*q,ne==="ostacolo"&&(fe+=Math.sin(I.roll)*20*q)}Ji&&(I.rollV+=(Math.random()-.5)*14*q,hi+=Math.sin(B.t*3.1)*.09),I.rollV+=((hi-I.roll)*5.2-I.rollV*3)*q,I.roll+=I.rollV*q,I.pitch=ft(I.pitch,Hi,1.6),de.x+=fe,de.y-=be,qt&&qt!=="schianto"&&(de.y=b.z+I.distPista,de.x=b.x+(qt==="atterraggio"||qt==="atterrato"?I.allinea*46:0));let os=_.gruppo,za=qt?0:1,Hn=B.scossa;os.position.set(Math.sin(B.t*.43)*.5*za+Math.sin(B.t*23)*.03*Hn,(Math.sin(B.t*.61)*.55+I.spinta*1.1-I.danno*.5)*za+Math.sin(B.t*27)*.06*Hn+(Ji?Math.sin(B.t*4.3)*.9+Math.sin(B.t*7.1)*.4:0),0),qt==="schianto"&&(os.position.y=Math.sin(B.t*.9)*.16),Ct.set(I.pitch+Math.sin(B.t*21)*.0016*Hn,0,-I.roll+Math.sin(B.t*25)*.0035*Hn),os.quaternion.setFromEuler(Ct),(qt==="atterraggio"||qt==="atterrato")&&(Ct.set(I.pitch,-(B.allinea-I.allinea)*.25,-I.roll,"YXZ"),os.quaternion.setFromEuler(Ct)),os.updateMatrixWorld(),B.suolo=Zi,B.rpm=qt==="schianto"?0:1;let cc=qt==="schianto"||qt==="atterrato"||qt==="decollo"&&B.seqT<3;_.u.uFless.value=(cc?-.15:.75)+Math.sin(B.t*2.1)*(.05+.28*I.danno+Ji*.35)+Math.sin(B.t*17)*.05*Hn+I.spinta*.15,_.u.uFlessAs.value=Math.sin(B.t*2.9)*(.05*I.danno+Ji*.22)-I.rollV*.25,_.u.uTremo.value=cc?0:Math.sin(B.t*22)*(.006+.05*Hn+(Ji?.055:0)+I.danno*.03)*(.6+.4*Math.sin(B.t*1.7)),_.u.uFlap.value=ft(_.u.uFlap.value,qt==="atterraggio"||qt==="atterrato"?.52:qt==="decollo"?.2:0,2),_.u.uFuliggine.value=ai(I.danno*1.1-.15+(B.motore?0:.5),0,1),_.aggiorna(q,B),D(q),Tt(q),rt();let pd=I.alt-(Kt.mareNubi||0);g.aggiorna(I.alt,pd),b.aggiorna(q,de,I.alt,l,nt),x.aggiorna(q,B,I,M),P.aggiorna(q,B,os),_t(q),P.stacco&&(P.stacco=!1,S.taglio()),l.updateMatrixWorld(),y.base=It[2],y.mesh.visible=qt!=="schianto"||!0,y.aggiorna(be,fe,I.alt,l.position),M.aggiorna(q,Zi===null?-1e9:Zi),S.aggiorna(q,l,I.alt,de,It[2]),Ft===3&&!qt&&(I.lampT-=q,I.lampT<0&&(I.lampT=3.5+Math.random()*6,w.colpo(l.position,I.alt,P.m))),w.aggiorna(q,u.uLampo.value),w.pioggia.visible&&(w.uP.uForza.value=1,w.uP.uVel.value.set(0,-14,qt?20:85)),L.position.copy(u.uSole.value).multiplyScalar(70);let Ha=u.uLampo.value;if(L.color.copy(u.uColSole.value),L.color.r+=Ha.r*1.2,L.color.g+=Ha.g*1.2,L.color.b+=Ha.b*1.2,I.veloT>=0){I.veloT+=q;let Fe=I.veloT/I.veloDur,T=Math.sin(Math.min(1,Fe)*Math.PI);if(z.uA.value=Math.min(1,T*1.9)*I.veloMax,Fe>.42&&I.veloFa){let N=I.veloFa;I.veloFa=null,N()}Fe>=1&&(I.veloT=-1,z.uA.value=0),k.visible=z.uA.value>.003}else if(!qt&&!ne&&(I.passaT-=q,I.passaT<0)){I.passaT=16+Math.random()*16;let Fe=I.alt-It[2];Fe>-500&&Fe<900&&ut(1.3,null,.72)}}function gt(q){if(!q){B.sequenza||(x.via(),P.taglia("inseguimento",!0));return}B.sequenza||(q==="turbolenza"?P.taglia("inseguimento",!0):q==="motore"?P.taglia("avaria",!0):q==="ostacolo"?(x.arriva(),P.taglia("avanti",!0)):q==="ispettore"?P.taglia("fianco",!0):P.taglia("passaggio",!0))}let Pt=q=>xt.copy(q).applyMatrix4(_.gruppo.matrixWorld);function D(q){let ft=B.sequenza,It=Lt==="basso",qt=ft==="schianto"?1.5:ft==="atterrato"?Math.max(4,I.vel):74,de=ai((I.danno-.18)*1.5,0,1)+(B.motore?0:.5),ne=It?22:62;if(de>.02)for(I.fumoR+=q*ne*(ft==="schianto"?.25:.45+.55*ai(de,0,1));I.fumoR>1;){I.fumoR--;let fe=Pt(_.motoreSx),hi=ai(.45+de,0,1.3),Hi=.2-.165*ai(de,0,1),Zi=ft==="schianto"?2.6:.4;M.nasci(ld,fe.x+(Math.random()-.5)*.5,fe.y+(Math.random()-.5)*.5,fe.z+Math.random()*qt/ne,(Math.random()-.5)*2.2,Zi+(Math.random()-.5)*1.6,qt*(.9+Math.random()*.2),.7*hi,(It?8:7)*hi,It?2:2.4,ai(.3+de*.45,0,.8),Hi,Hi*.96,Hi*.92)}let be=ft==="schianto"?0:ai((I.danno-.55)*2.2,0,1)+(B.motore?0:.85);if(be>.05)for(I.fuocoR+=q*(It?16:30);I.fuocoR>1;){I.fuocoR--;let fe=Pt(_.motoreSx),hi=ai(.55+be*.6,0,1.2)*(.75+Math.random()*.5);M.nasci(Qg,fe.x+(Math.random()-.5)*.9,fe.y+(Math.random()-.5)*1,fe.z-2.6+Math.random()*3.2,(Math.random()-.5)*1.5,Math.random()*1.2,7+Math.random()*9,.75*hi,1.15*hi,.22+Math.random()*.2,.34/Kt.esposizione),Math.random()<.22&&M.nasci(cd,fe.x,fe.y,fe.z,(Math.random()-.5)*6,Math.random()*4,30+Math.random()*20,.06,.02,.5+Math.random()*.5,.35/Kt.esposizione)}if(ft==="atterrato"&&B.seqT<1.3)for(I.sbuffo+=q*(It?24:50);I.sbuffo>1;){I.sbuffo--;let fe=Math.random()<.5?-3.8:3.8;M.nasci(ld,fe+(Math.random()-.5),-3.7,1.5,(Math.random()-.5)*3,1+Math.random()*2,I.vel*.72,.6,5.5,1.6,.55,.75,.75,.77)}if(ft==="schianto"&&B.seqT<1.6)for(I.sbuffo+=q*(It?30:70);I.sbuffo>1;){I.sbuffo--;let fe=Math.random()<.5?-1:1;M.nasci(Oa,fe*(2+Math.random()*6),-.6,-15+Math.random()*28,fe*(4+Math.random()*8),7+Math.random()*9,(Math.random()-.5)*8,.8,5,1.7,.55,.9,.93,.95)}}let J=[new A(-17.1,.9,5.2),new A(17.1,.9,5.2),new A(0,2.18,-3.5),new A(0,-2.5,-1),new A(0,1.4,20.6),new A(-2.3,-1.25,-5.2),new A(2.3,-1.25,-5.2)];function rt(){let q=Kt.notte?.42:.9/Kt.esposizione*.35,ft=_.u.uFless.value,It=B.t,qt=fd(It*.9)<.05||fd(It*.9)>.12&&fd(It*.9)<.16?1:0,de=fd(It*.8+.4)<.09?1:0,ne=Kt.notte?1:.55;for(let be=0;be<7;be++){Xt.copy(J[be]),be<2&&(Xt.y+=ft,_.vero||Xt.set(Math.sign(Xt.x)*16.8,.3,3.5));let fe=Pt(Xt);be===0?M.luce(0,fe.x,fe.y,fe.z,1.1*ne,2.2*q+qt*9*q,1,.1+qt*.8,.07+qt*.8):be===1?M.luce(1,fe.x,fe.y,fe.z,1.1*ne,2.2*q+qt*9*q,.1+qt*.9,1,.35+qt*.6):be<4?M.luce(be,fe.x,fe.y,fe.z,1.1*ne,de*4*q,1,.09,.04):be===4?M.luce(4,fe.x,fe.y,fe.z,1.1*ne,1.8*q,1,1,1):M.luce(be,fe.x,fe.y,fe.z,1.7*ne,B.sequenza==="atterraggio"||B.sequenza==="decollo"||B.sequenza==="atterrato"?5*q:0,1,.95,.85)}}let ot=new A;function _t(q){l.getWorldDirection(ot);let ft=Kt.notte?0:ai((ot.dot(u.uSole.value)-.86)/.12,0,1);I.occhio=P.stacco?ft*.5:(I.occhio||0)+(ft-(I.occhio||0))*(1-Math.exp(-q*.9)),a.toneMappingExposure=Kt.esposizione*(1.06-.24*I.occhio)}function Tt(q){if(B.sequenza&&B.sequenza!=="decollo"&&B.sequenza!=="atterraggio")return;let ft=Lt==="basso",It=74,qt=ai(Math.abs(I.rollV)*2.4+Math.abs(I.roll)*1.6+I.spinta*.5-.12,0,1)*(Kt.notte?.5:1);if(!ft&&qt>.05)for(I.scieR=(I.scieR||0)+q*46;I.scieR>1;){I.scieR--;for(let de=0;de<2;de++){Xt.copy(J[de]),Xt.y+=_.u.uFless.value,Xt.z+=1;let ne=Pt(Xt);M.nasci(Oa,ne.x,ne.y,ne.z+Math.random()*1.6,0,-.5,It,.1,.55,.55,.3*qt,1,1,1)}}if(!ft&&Kt.condensa&&B.motore&&!B.sequenza)for(I.condR=(I.condR||0)+q*18;I.condR>1;){I.condR--;for(let de=0;de<2;de++){let ne=Pt(de?_.motoreDx:_.motoreSx);M.nasci(Oa,ne.x,ne.y,ne.z+20+Math.random()*4,Math.random()-.5,0,It,.8,3.2,1.9,.26,1,1,1)}}if(I.brandT=(I.brandT===void 0?3:I.brandT)-q,I.brandT<0&&!B.sequenza){I.brandT=2.2+Math.random()*5,l.getWorldDirection(ot);let de=ft?1:3;for(let ne=0;ne<de;ne++)M.nasci(Oa,l.position.x+ot.x*16+(Math.random()-.5)*16,l.position.y+ot.y*16-3+(Math.random()-.5)*7,l.position.z+ot.z*16-50-ne*9,0,0,88,5,7,1.25,.13,1,1,1)}}function $t(q=.033){a.info.reset();let ft=B.sequenza?ai(1.6-I.alt/60,0,1):0;f.uSagomaK.value=ft,f.uSagomaR.value=.9+Math.max(0,I.alt-4)*.16,ft>.01&&_.vero&&(v.position.copy(u.uSole.value).multiplyScalar(120),v.up.set(0,1,.01),v.lookAt(0,0,0),v.updateMatrixWorld(),f.uSagomaM.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),_.sagoma(a,h,v)),l.updateMatrixWorld();let It=B.sequenza?ai(1.5-I.alt/50,0,1):0;It>.01&&p.rt&&(L.layers.enable(1),U.layers.enable(1),p.includi(_.gruppo),p.includi(M.mesh),p.includi(b.luci)),p.disegna(a,o,l,-I.alt,It),S.disegna(l),R.pronta&&Lt!=="basso"&&!(n&&n.senzaLente)?R.disegna(o,l,u.uScorri.value.x,I.alt,u.uScorri.value.y,q):a.render(o,l)}let st=!1;function ie(q){if(Dt=Et&&Vt&&!ct?requestAnimationFrame(ie):0,!Dt||!mt||E.meta&&(st=!st))return;let ft=Me?q-Me:16;Me=q,E.misura(ft),K(ai(ft/1e3,.001,.07)),$t(ai(ft/1e3,.001,.07))}let Ot=q=>{q.preventDefault(),ct=!0,cancelAnimationFrame(Dt),Dt=0,i("perso")};s.addEventListener("webglcontextlost",Ot);let St=()=>{Me=0,E.riparti()};document.addEventListener("visibilitychange",St),Ie(t==="auto"?"basso":t);let ae=n&&n.tratta!==void 0?n.tratta:0;Z=ae,F(ae),_.facce(["\u{1F920}","\u{1F60E}","\u{1F913}","\u{1F978}","\u{1F631}","\u{1F921}"].map(q=>({e:q,stato:"a"})));let ze=we(),Pi=[c.in(d.rumori,"rumori.webp",{ridotta:!1}),c.in(d.onde,"onde.webp",{aniso:2}),c.in(d.nubi,"nubi.webp",{ridotta:ze,ripeti:!1}),_.carica(c,ze).catch(q=>console.warn("scena: modello non caricato,",q.message)),_.svale(e+"../svale.webp").catch(()=>{})];if(t==="alto"&&Pi.push(S.prepara(c)),await Promise.race([Promise.all(Pi),new Promise(q=>setTimeout(q,9e3))]),!Et)return null;if(a.getContext().isContextLost())throw new Error("contesto WebGL perso");t!=="auto"&&t!=="basso"&&(he.pieno=!0),H();try{await Promise.race([C(),new Promise(q=>setTimeout(q,6e3))])}catch(q){}mt=!0,I.vetrina=!0,P.taglia("vetrina",!0),K(.016),$t(),i(Lt),n&&n.fermo||(Dt=requestAnimationFrame(ie));let Ba={tratta:vt,stato:Q,evento:et,ridimensiona:H,facce:q=>_.facce(q||[]),qualita(q){E.scegli(q)},attiva(q){Vt!==!!q&&(Vt=!!q,Me=0,E.riparti(),Vt&&!Dt&&Et&&!ct&&(Dt=requestAnimationFrame(ie)))},statistiche:()=>({fps:Math.round(E.fps*10)/10,livello:Lt,scala:Math.round(re*(E.meta,1)*100)/100,meta:E.meta,pixel:me+"x"+nt,chiamate:a.info.render.calls,triangoli:a.info.render.triangles,texture:a.info.memory.textures}),distruggi(){if(Et){Et=!1,cancelAnimationFrame(Dt),s.removeEventListener("webglcontextlost",Ot),document.removeEventListener("visibilitychange",St),c.vivo=!1;for(let q of[g,y,_,M,w,b,x,S])q.distruggi();m.geometry.dispose(),m.material.dispose(),h.dispose(),p.distruggi(),k.material.dispose(),it.geometry.dispose(),X.dispose(),L.dispose(),V&&V.dispose(),$.dispose(),ht&&ht.lut.dispose(),R.elimina();for(let q in d)d[q].value.dispose();a.dispose()}}};return n&&(Ba.debug={S:B,L:I,regia:P,aereo:_,passo:K,disegna:$t,R:a,scena:o,cam:l,inizia:lt,applicaTratta:F,governo:E,U:u,terra:g,nuvole:y,volume:S,configura:Ie}),Ba}return ov(u1);})();
