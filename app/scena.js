var VoloScena=(()=>{var vc=Object.defineProperty,rv=Object.defineProperties,av=Object.getOwnPropertyDescriptor,ov=Object.getOwnPropertyDescriptors,lv=Object.getOwnPropertyNames,Np=Object.getOwnPropertySymbols;var Fp=Object.prototype.hasOwnProperty,cv=Object.prototype.propertyIsEnumerable;var Up=(s,t,e)=>t in s?vc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e,Kt=(s,t)=>{for(var e in t||(t={}))Fp.call(t,e)&&Up(s,e,t[e]);if(Np)for(var e of Np(t))cv.call(t,e)&&Up(s,e,t[e]);return s},Me=(s,t)=>rv(s,ov(t));var Op=(s,t)=>{for(var e in t)vc(s,e,{get:t[e],enumerable:!0})},uv=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of lv(t))!Fp.call(s,n)&&n!==e&&vc(s,n,{get:()=>t[n],enumerable:!(i=av(t,n))||i.enumerable});return s};var hv=s=>uv(vc({},"__esModule",{value:!0}),s);var vb={};Op(vb,{creaScena:()=>gb});var Ti={};Op(Ti,{ACESFilmicToneMapping:()=>Th,AddEquation:()=>In,AddOperation:()=>Ff,AdditiveAnimationBlendMode:()=>Nh,AdditiveBlending:()=>_a,AgXToneMapping:()=>wh,AlphaFormat:()=>Dh,AlwaysCompare:()=>Bh,AlwaysDepth:()=>oo,AlwaysStencilFunc:()=>Xf,AmbientLight:()=>rl,AnimationAction:()=>ml,AnimationClip:()=>Ss,AnimationLoader:()=>Iu,AnimationMixer:()=>Wu,AnimationObjectGroup:()=>ku,AnimationUtils:()=>Pu,ArcCurve:()=>Co,ArrayCamera:()=>hl,ArrowHelper:()=>dh,AttachedBindMode:()=>du,Audio:()=>fl,AudioAnalyser:()=>Gu,AudioContext:()=>xa,AudioListener:()=>Hu,AudioLoader:()=>Bu,AxesHelper:()=>fh,BackSide:()=>li,BasicDepthPacking:()=>Wf,BasicShadowMap:()=>a0,BatchedMesh:()=>bo,BezierInterpolant:()=>el,Bone:()=>Kr,BooleanKeyframeTrack:()=>Cn,Box2:()=>gl,Box3:()=>ti,Box3Helper:()=>uh,BoxGeometry:()=>Wi,BoxHelper:()=>ch,BufferAttribute:()=>Ot,BufferGeometry:()=>Ft,BufferGeometryLoader:()=>ul,ByteType:()=>Ch,Cache:()=>hn,Camera:()=>Xi,CameraHelper:()=>lh,CanvasTexture:()=>Jn,CapsuleGeometry:()=>pn,CatmullRomCurve3:()=>Po,CineonToneMapping:()=>Eh,CircleGeometry:()=>wo,ClampToEdgeWrapping:()=>ci,Clock:()=>$u,Color:()=>ht,ColorKeyframeTrack:()=>fa,ColorManagement:()=>_e,Compatibility:()=>k0,CompressedArrayTexture:()=>wu,CompressedCubeTexture:()=>Au,CompressedTexture:()=>Qs,CompressedTextureLoader:()=>Lu,ConeGeometry:()=>vs,ConstantAlphaFactor:()=>Df,ConstantColorFactor:()=>If,Controls:()=>mh,CubeCamera:()=>lr,CubeDepthTexture:()=>ea,CubeReflectionMapping:()=>ji,CubeRefractionMapping:()=>Ln,CubeTexture:()=>gs,CubeTextureLoader:()=>Du,CubicBezierCurve:()=>na,CubicBezierCurve3:()=>Io,CubicInterpolant:()=>jo,CullFaceBack:()=>xh,CullFaceFront:()=>xf,CullFaceFrontBack:()=>r0,CullFaceNone:()=>vf,Curve:()=>Oi,CurvePath:()=>Do,CustomBlending:()=>Pi,CustomToneMapping:()=>Ma,CylinderGeometry:()=>qi,Cylindrical:()=>Qu,Data3DTexture:()=>Xn,DataArrayTexture:()=>Xs,DataTexture:()=>$e,DataTextureLoader:()=>Nu,DataUtils:()=>Es,DecrementStencilOp:()=>M0,DecrementWrapStencilOp:()=>b0,DefaultLoadingManager:()=>ap,DepthFormat:()=>dn,DepthStencilFormat:()=>vn,DepthTexture:()=>Ki,DetachedBindMode:()=>Of,DirectionalLight:()=>or,DirectionalLightHelper:()=>oh,DiscreteInterpolant:()=>tl,DodecahedronGeometry:()=>Ao,DoubleSide:()=>Ve,DstAlphaFactor:()=>wf,DstColorFactor:()=>Rf,DynamicCopyUsage:()=>O0,DynamicDrawUsage:()=>Un,DynamicReadUsage:()=>N0,EdgesGeometry:()=>Ro,EllipseCurve:()=>js,EqualCompare:()=>Jf,EqualDepth:()=>co,EqualStencilFunc:()=>A0,EquirectangularReflectionMapping:()=>hr,EquirectangularRefractionMapping:()=>dr,Euler:()=>Fi,EventDispatcher:()=>Ui,ExternalTexture:()=>ia,ExtrudeGeometry:()=>Oo,FileLoader:()=>Qi,Float16BufferAttribute:()=>Su,Float32BufferAttribute:()=>Pt,FloatType:()=>ei,Fog:()=>vo,FogExp2:()=>go,FramebufferTexture:()=>ta,FrontSide:()=>ts,Frustum:()=>An,FrustumArray:()=>Qr,GLBufferAttribute:()=>Zu,GLSL1:()=>z0,GLSL3:()=>zh,GreaterCompare:()=>$f,GreaterDepth:()=>ho,GreaterEqualCompare:()=>Oh,GreaterEqualDepth:()=>uo,GreaterEqualStencilFunc:()=>I0,GreaterStencilFunc:()=>C0,GridHelper:()=>rh,Group:()=>hi,HTMLTexture:()=>Ru,HalfFloatType:()=>We,HemisphereLight:()=>rr,HemisphereLightHelper:()=>sh,IcosahedronGeometry:()=>Bo,ImageBitmapLoader:()=>Ou,ImageLoader:()=>bs,ImageUtils:()=>mo,IncrementStencilOp:()=>y0,IncrementWrapStencilOp:()=>S0,InstancedBufferAttribute:()=>fi,InstancedBufferGeometry:()=>jn,InstancedInterleavedBuffer:()=>cl,InstancedMesh:()=>So,Int16BufferAttribute:()=>yu,Int32BufferAttribute:()=>Mu,Int8BufferAttribute:()=>vu,IntType:()=>yl,InterleavedBuffer:()=>ms,InterleavedBufferAttribute:()=>Yn,Interpolant:()=>Kn,InterpolateBezier:()=>fu,InterpolateDiscrete:()=>Wr,InterpolateLinear:()=>po,InterpolateSmooth:()=>eo,InterpolationSamplingMode:()=>G0,InterpolationSamplingType:()=>V0,InvertStencilOp:()=>E0,KeepStencilOp:()=>io,KeyframeTrack:()=>Ci,LOD:()=>_o,LatheGeometry:()=>zo,Layers:()=>Ys,LessCompare:()=>Zf,LessDepth:()=>lo,LessEqualCompare:()=>Fh,LessEqualDepth:()=>Ws,LessEqualStencilFunc:()=>R0,LessStencilFunc:()=>w0,Light:()=>mn,LightProbe:()=>ol,LightShadow:()=>ar,Line:()=>fn,Line3:()=>th,LineBasicMaterial:()=>oi,LineCurve:()=>sa,LineCurve3:()=>Lo,LineDashedMaterial:()=>Qo,LineLoop:()=>Eo,LineSegments:()=>Ri,LinearFilter:()=>le,LinearInterpolant:()=>da,LinearMipMapLinearFilter:()=>h0,LinearMipMapNearestFilter:()=>u0,LinearMipmapLinearFilter:()=>Bi,LinearMipmapNearestFilter:()=>Rh,LinearSRGBColorSpace:()=>ki,LinearToneMapping:()=>Sh,LinearTransfer:()=>Xr,Loader:()=>pi,LoaderUtils:()=>va,LoadingManager:()=>ma,LoopOnce:()=>Bf,LoopPingPong:()=>Hf,LoopRepeat:()=>zf,MOUSE:()=>n0,Material:()=>Ke,MaterialBlending:()=>o0,MaterialLoader:()=>ll,MathUtils:()=>ip,Matrix2:()=>ju,Matrix3:()=>oe,Matrix4:()=>Ht,MaxEquation:()=>bf,Mesh:()=>Yt,MeshBasicMaterial:()=>$i,MeshDepthMaterial:()=>Ms,MeshDistanceMaterial:()=>ha,MeshLambertMaterial:()=>$o,MeshMatcapMaterial:()=>Ko,MeshNormalMaterial:()=>Jo,MeshPhongMaterial:()=>Yo,MeshPhysicalMaterial:()=>ir,MeshStandardMaterial:()=>ys,MeshToonMaterial:()=>Zo,MinEquation:()=>Sf,MirroredRepeatWrapping:()=>qn,MixOperation:()=>Uf,MultiplyBlending:()=>yh,MultiplyOperation:()=>ya,NearestFilter:()=>Pe,NearestMipMapLinearFilter:()=>c0,NearestMipMapNearestFilter:()=>l0,NearestMipmapLinearFilter:()=>_l,NearestMipmapNearestFilter:()=>Sa,NeutralToneMapping:()=>Ah,NeverCompare:()=>Yf,NeverDepth:()=>ao,NeverStencilFunc:()=>T0,NoBlending:()=>ws,NoColorSpace:()=>Nn,NoNormalPacking:()=>m0,NoToneMapping:()=>gn,NormalAnimationBlendMode:()=>ec,NormalBlending:()=>ur,NormalGAPacking:()=>v0,NormalRGPacking:()=>g0,NotEqualCompare:()=>Kf,NotEqualDepth:()=>fo,NotEqualStencilFunc:()=>P0,NumberKeyframeTrack:()=>nr,Object3D:()=>Ce,ObjectLoader:()=>Fu,ObjectSpaceNormalMap:()=>qf,OctahedronGeometry:()=>ca,OneFactor:()=>ii,OneMinusConstantAlphaFactor:()=>Nf,OneMinusConstantColorFactor:()=>Lf,OneMinusDstAlphaFactor:()=>Af,OneMinusDstColorFactor:()=>Cf,OneMinusSrcAlphaFactor:()=>es,OneMinusSrcColorFactor:()=>vl,OrthographicCamera:()=>Qn,PCFShadowMap:()=>Ts,PCFSoftShadowMap:()=>_f,PMREMGenerator:()=>gr,Path:()=>xs,PerspectiveCamera:()=>Be,Plane:()=>Di,PlaneGeometry:()=>bi,PlaneHelper:()=>hh,PointLight:()=>sl,PointLightHelper:()=>nh,Points:()=>Ks,PointsMaterial:()=>jr,PolarGridHelper:()=>ah,PolyhedronGeometry:()=>$n,PositionalAudio:()=>Vu,PropertyBinding:()=>Re,PropertyMixer:()=>pl,QuadraticBezierCurve:()=>ra,QuadraticBezierCurve3:()=>aa,Quaternion:()=>He,QuaternionKeyframeTrack:()=>sr,QuaternionLinearInterpolant:()=>il,R11_EAC_Format:()=>Ll,RED_GREEN_RGTC2_Format:()=>Pa,RED_RGTC1_Format:()=>Ql,REVISION:()=>gf,RG11_EAC_Format:()=>Ca,RGBADepthPacking:()=>Uh,RGBAFormat:()=>di,RGBAIntegerFormat:()=>El,RGBA_ASTC_10x10_Format:()=>Xl,RGBA_ASTC_10x5_Format:()=>kl,RGBA_ASTC_10x6_Format:()=>Wl,RGBA_ASTC_10x8_Format:()=>ql,RGBA_ASTC_12x10_Format:()=>Yl,RGBA_ASTC_12x12_Format:()=>Zl,RGBA_ASTC_4x4_Format:()=>Ul,RGBA_ASTC_5x4_Format:()=>Fl,RGBA_ASTC_5x5_Format:()=>Ol,RGBA_ASTC_6x5_Format:()=>Bl,RGBA_ASTC_6x6_Format:()=>zl,RGBA_ASTC_8x5_Format:()=>Hl,RGBA_ASTC_8x6_Format:()=>Vl,RGBA_ASTC_8x8_Format:()=>Gl,RGBA_BPTC_Format:()=>Jl,RGBA_ETC2_EAC_Format:()=>Il,RGBA_PVRTC_2BPPV1_Format:()=>Rl,RGBA_PVRTC_4BPPV1_Format:()=>Al,RGBA_S3TC_DXT1_Format:()=>wa,RGBA_S3TC_DXT3_Format:()=>Aa,RGBA_S3TC_DXT5_Format:()=>Ra,RGBDepthPacking:()=>f0,RGBFormat:()=>ba,RGBIntegerFormat:()=>d0,RGB_BPTC_SIGNED_Format:()=>$l,RGB_BPTC_UNSIGNED_Format:()=>Kl,RGB_ETC1_Format:()=>Cl,RGB_ETC2_Format:()=>Pl,RGB_PVRTC_2BPPV1_Format:()=>wl,RGB_PVRTC_4BPPV1_Format:()=>Tl,RGB_S3TC_DXT1_Format:()=>Ta,RGDepthPacking:()=>p0,RGFormat:()=>xn,RGIntegerFormat:()=>bl,RawShaderMaterial:()=>ua,Ray:()=>Zn,Raycaster:()=>Ju,RectAreaLight:()=>al,RedFormat:()=>pr,RedIntegerFormat:()=>Ea,ReinhardToneMapping:()=>bh,RenderObjectRefreshType:()=>W0,RenderTarget:()=>Jr,RenderTarget3D:()=>qu,RepeatWrapping:()=>Ji,ReplaceStencilOp:()=>_0,ReverseSubtractEquation:()=>Mf,RingGeometry:()=>er,SIGNED_R11_EAC_Format:()=>Dl,SIGNED_RED_GREEN_RGTC2_Format:()=>tc,SIGNED_RED_RGTC1_Format:()=>jl,SIGNED_RG11_EAC_Format:()=>Nl,SRGBColorSpace:()=>ke,SRGBTransfer:()=>Ae,Scene:()=>Si,ShaderChunk:()=>pe,ShaderLib:()=>_n,ShaderMaterial:()=>ae,ShadowMaterial:()=>Xo,Shape:()=>_s,ShapeGeometry:()=>Ho,ShapePath:()=>ph,ShapeUtils:()=>Zi,ShortType:()=>Ph,Skeleton:()=>Mo,SkeletonHelper:()=>ih,SkinnedMesh:()=>yo,Source:()=>pu,Sphere:()=>Je,SphereGeometry:()=>Rn,Spherical:()=>Ku,SphericalHarmonics3:()=>ga,SplineCurve:()=>oa,SpotLight:()=>nl,SpotLightHelper:()=>eh,Sprite:()=>xo,SpriteMaterial:()=>$r,SrcAlphaFactor:()=>Mh,SrcAlphaSaturateFactor:()=>Pf,SrcColorFactor:()=>Tf,StaticCopyUsage:()=>F0,StaticDrawUsage:()=>ic,StaticReadUsage:()=>D0,StereoCamera:()=>zu,StreamCopyUsage:()=>B0,StreamDrawUsage:()=>L0,StreamReadUsage:()=>U0,StringKeyframeTrack:()=>Pn,SubtractEquation:()=>yf,SubtractiveBlending:()=>_h,TOUCH:()=>s0,TangentSpaceNormalMap:()=>Dn,TetrahedronGeometry:()=>Vo,Texture:()=>Fe,TextureLoader:()=>Uu,TextureSource:()=>Gi,TextureUtils:()=>gh,Timer:()=>dl,TimestampQuery:()=>H0,TorusGeometry:()=>Go,TorusKnotGeometry:()=>ko,Triangle:()=>ps,TriangleFanDrawMode:()=>kf,TriangleStripDrawMode:()=>Gf,TrianglesDrawMode:()=>Vf,TubeGeometry:()=>Wo,UVMapping:()=>xl,Uint16BufferAttribute:()=>Js,Uint32BufferAttribute:()=>$s,Uint8BufferAttribute:()=>xu,Uint8ClampedBufferAttribute:()=>_u,Uniform:()=>Xu,UniformsGroup:()=>Yu,UniformsLib:()=>It,UniformsUtils:()=>rp,UnsignedByteType:()=>mi,UnsignedInt101111Type:()=>Lh,UnsignedInt248Type:()=>As,UnsignedInt5999Type:()=>Ih,UnsignedIntType:()=>Ii,UnsignedShort4444Type:()=>Ml,UnsignedShort5551Type:()=>Sl,UnsignedShortType:()=>fr,VSMShadowMap:()=>cr,Vector2:()=>Q,Vector3:()=>C,Vector4:()=>fe,VectorKeyframeTrack:()=>pa,VideoFrameTexture:()=>Tu,VideoTexture:()=>To,WebGL3DRenderTarget:()=>gu,WebGLArrayRenderTarget:()=>mu,WebGLCoordinateSystem:()=>Ni,WebGLCubeRenderTarget:()=>La,WebGLRenderTarget:()=>Le,WebGLRenderer:()=>ac,WebGLUtils:()=>zg,WebGPUCoordinateSystem:()=>ds,WebXRController:()=>Zs,WireframeGeometry:()=>qo,WrapAroundEnding:()=>qr,ZeroCurvatureEnding:()=>us,ZeroFactor:()=>Ef,ZeroSlopeEnding:()=>hs,ZeroStencilOp:()=>x0,createCanvasElement:()=>Qf,error:()=>kt,getConsoleFunction:()=>Z0,log:()=>Zr,setConsoleFunction:()=>Y0,warn:()=>At,warnOnce:()=>ui});var gf="188",n0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},s0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,xh=1,xf=2,r0=3,a0=0,Ts=1,_f=2,cr=3,ts=0,li=1,Ve=2,ws=0,ur=1,_a=2,_h=3,yh=4,Pi=5,o0=6,In=100,yf=101,Mf=102,Sf=103,bf=104,Ef=200,ii=201,Tf=202,vl=203,Mh=204,es=205,wf=206,Af=207,Rf=208,Cf=209,Pf=210,If=211,Lf=212,Df=213,Nf=214,ao=0,oo=1,lo=2,Ws=3,co=4,uo=5,ho=6,fo=7,ya=0,Uf=1,Ff=2,gn=0,Sh=1,bh=2,Eh=3,Th=4,Ma=5,wh=6,Ah=7,du="attached",Of="detached",xl=300,ji=301,Ln=302,hr=303,dr=304,Ji=1e3,ci=1001,qn=1002,Pe=1003,Sa=1004,l0=1004,_l=1005,c0=1005,le=1006,Rh=1007,u0=1007,Bi=1008,h0=1008,mi=1009,Ch=1010,Ph=1011,fr=1012,yl=1013,Ii=1014,ei=1015,We=1016,Ml=1017,Sl=1018,As=1020,Ih=35902,Lh=35899,Dh=1021,ba=1022,di=1023,dn=1026,vn=1027,pr=1028,Ea=1029,xn=1030,bl=1031,d0=1032,El=1033,Ta=33776,wa=33777,Aa=33778,Ra=33779,Tl=35840,wl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Ca=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Hl=37813,Vl=37814,Gl=37815,kl=37816,Wl=37817,ql=37818,Xl=37819,Yl=37820,Zl=37821,Jl=36492,$l=36494,Kl=36495,Ql=36283,jl=36284,Pa=36285,tc=36286,Bf=2200,zf=2201,Hf=2202,Wr=2300,po=2301,eo=2302,fu=2303,us=2400,hs=2401,qr=2402,ec=2500,Nh=2501,Vf=0,Gf=1,kf=2,Wf=3200,Uh=3201,f0=3202,p0=3203,Dn=0,qf=1,Nn="",ke="srgb",ki="srgb-linear",Xr="linear",Ae="srgb",m0="",g0="rg",v0="ga",x0=0,io=7680,_0=7681,y0=7682,M0=7683,S0=34055,b0=34056,E0=5386,T0=512,w0=513,A0=514,R0=515,C0=516,P0=517,I0=518,Xf=519,Yf=512,Zf=513,Jf=514,Fh=515,$f=516,Kf=517,Oh=518,Bh=519,ic=35044,Un=35048,L0=35040,D0=35045,N0=35049,U0=35041,F0=35046,O0=35050,B0=35042,z0="100",zh="300 es",Ni=2e3,ds=2001,H0={COMPUTE:"compute",RENDER:"render"},V0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},G0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},k0={TEXTURE_COMPARE:"depthTextureCompare"},W0={NONE:0,SHARED:1,FULL:2};function dv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Bp(s,t){let e=s.length;for(s.push(t);e>0;){let i=e-1>>1;if(s[i]<=t)break;s[e]=s[i],e=i}s[e]=t}function zp(s){let t=s[0],e=s.pop(),i=s.length;if(i===0)return t;let n=0,r;for(;(r=2*n+1)<i&&(r+1<i&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[n]=s[r],n=r;return s[n]=e,t}var q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(q0.Float16Array=Float16Array);function Vr(s,t){return new q0[s](t)}function X0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qf(){let s=Yr("canvas");return s.style.display="block",s}var Hp={},fs=null;function Y0(s){fs=s}function Z0(){return fs}function Zr(...s){let t="THREE."+s.shift();fs?fs("log",t,...s):console.log(t,...s)}function J0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function At(...s){s=J0(s);let t="THREE."+s.shift();if(fs)fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=J0(s);let t="THREE."+s.shift();if(fs)fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ui(...s){let t=s.join(" ");t in Hp||(Hp[t]=!0,At(...s))}function $0(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var K0={[ao]:ao,[lo]:ho,[co]:co,[Ws]:uo,[oo]:oo,[ho]:lo,[fo]:fo,[uo]:Ws},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vp=1234567,ks=Math.PI/180,qs=180/Math.PI;function tn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_i[s&255]+_i[s>>8&255]+_i[s>>16&255]+_i[s>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[e&63|128]+_i[e>>8&255]+"-"+_i[e>>16&255]+_i[e>>24&255]+_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function jf(s,t){return(s%t+t)%t}function fv(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function pv(s,t,e){return s!==t?(e-s)/(t-s):0}function no(s,t,e){return(1-e)*s+e*t}function mv(s,t,e,i){return no(s,t,1-Math.exp(-e*i))}function gv(s,t=1){return t-Math.abs(jf(s,t*2)-t)}function vv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _v(s,t){return s+Math.floor(Math.random()*(t-s+1))}function yv(s,t){return s+Math.random()*(t-s)}function Mv(s){return s*(.5-Math.random())}function Sv(s){s!==void 0&&(Vp=s);let t=Vp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bv(s){return s*ks}function Ev(s){return s*qs}function Tv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function nc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Av(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*u,o*c);break;default:At("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Hh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ep(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ip={DEG2RAD:ks,RAD2DEG:qs,generateUUID:tn,clamp:ie,euclideanModulo:jf,mapLinear:fv,inverseLerp:pv,lerp:no,damp:mv,pingpong:gv,smoothstep:vv,smootherstep:xv,randInt:_v,randFloat:yv,randFloatSpread:Mv,seededRandom:Sv,degToRad:bv,radToDeg:Ev,isPowerOfTwo:Tv,ceilPowerOfTwo:wv,floorPowerOfTwo:nc,setQuaternionFromProperEuler:Av,normalize:ep,denormalize:tp},cp=class cp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cp.prototype.isVector2=!0;var Q=cp,He=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*v;g<0&&(h=-h,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),h=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:At("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},up=class up{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _d.copy(this).projectOnVector(t),this.sub(_d)}reflect(t){return this.sub(_d.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};up.prototype.isVector3=!0;var C=up,_d=new C,Gp=new He,hp=class hp{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],_=n[1],y=n[4],M=n[7],b=n[2],S=n[5],x=n[8];return r[0]=a*v+o*_+l*b,r[3]=a*g+o*y+l*S,r[6]=a*m+o*M+l*x,r[1]=c*v+u*_+d*b,r[4]=c*g+u*y+d*S,r[7]=c*m+u*M+d*x,r[2]=h*v+f*_+p*b,r[5]=h*g+f*y+p*S,r[8]=h*m+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+i*h+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(n*c-u*i)*v,t[2]=(o*i-n*a)*v,t[3]=h*v,t[4]=(u*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yd.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yd.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hp.prototype.isMatrix3=!0;var oe=hp,yd=new oe,kp=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rv(){let s={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(n.r=Wn(n.r),n.g=Wn(n.g),n.b=Wn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(n.r=kr(n.r),n.g=kr(n.g),n.b=kr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nn?Xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ki]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:kp,fromXYZ:Wp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:kp,fromXYZ:Wp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}var _e=Rv();function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Mr,mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Yr("canvas")),Mr.width=t.width,Mr.height=t.height;let n=Mr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return At("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cv=0,Gi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=tn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Md(n[a].image)):r.push(Md(n[a]))}else r=Md(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Md(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(At("Texture: Unable to serialize Texture."),{})}var pu=class extends Gi{constructor(t=null){ui('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},Pv=0,Sd=new C,Fe=class s extends Ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ci,n=ci,r=le,a=Bi,o=di,l=mi,c=s.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=tn(),this.name="",this.source=new Gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){At(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){At(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case qn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case qn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=xl;Fe.DEFAULT_ANISOTROPY=1;var dp=class dp{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,b=(m+1)/2,S=(u+h)/4,x=(d+v)/4,T=(p+g)/4;return y>M&&y>b?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=S/i,r=x/i):M>b?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=S/n,r=T/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=x/r,n=T/r),this.set(i,n,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dp.prototype.isVector4=!0;var fe=dp,Jr=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Fe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Gi(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Jr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xs=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},mu=class extends Le{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Xs(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Xn=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},gu=class extends Le{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Xn(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},vh=class vh{constructor(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,g)}set(t,e,i,n,r,a,o,l,c,u,d,h,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iv,t,Lv)}lookAt(t,e,i){let n=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),rs.crossVectors(i,Hi),rs.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),rs.crossVectors(i,Hi)),rs.normalize(),xc.crossVectors(Hi,rs),n[0]=rs.x,n[4]=xc.x,n[8]=Hi.x,n[1]=rs.y,n[5]=xc.y,n[9]=Hi.y,n[2]=rs.z,n[6]=xc.z,n[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],y=i[7],M=i[11],b=i[15],S=n[0],x=n[4],T=n[8],I=n[12],A=n[1],U=n[5],O=n[9],N=n[13],z=n[2],W=n[6],Z=n[10],G=n[14],$=n[3],Y=n[7],tt=n[11],ct=n[15];return r[0]=a*S+o*A+l*z+c*$,r[4]=a*x+o*U+l*W+c*Y,r[8]=a*T+o*O+l*Z+c*tt,r[12]=a*I+o*N+l*G+c*ct,r[1]=u*S+d*A+h*z+f*$,r[5]=u*x+d*U+h*W+f*Y,r[9]=u*T+d*O+h*Z+f*tt,r[13]=u*I+d*N+h*G+f*ct,r[2]=p*S+v*A+g*z+m*$,r[6]=p*x+v*U+g*W+m*Y,r[10]=p*T+v*O+g*Z+m*tt,r[14]=p*I+v*N+g*G+m*ct,r[3]=_*S+y*A+M*z+b*$,r[7]=_*x+y*U+M*W+b*Y,r[11]=_*T+y*O+M*Z+b*tt,r[15]=_*I+y*N+M*G+b*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*h,y=o*f-c*d,M=o*h-l*d,b=a*f-c*u,S=a*h-l*u,x=a*d-o*u;return e*(v*_-g*y+m*M)-i*(p*_-g*b+m*S)+n*(p*y-v*b+m*x)-r*(p*M-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-i*a,y=e*l-n*a,M=e*c-r*a,b=i*l-n*o,S=i*c-r*o,x=n*c-r*l,T=u*v-d*p,I=u*g-h*p,A=u*m-f*p,U=d*g-h*v,O=d*m-f*v,N=h*m-f*g,z=_*N-y*O+M*U+b*A-S*I+x*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*N-l*O+c*U)*W,t[1]=(n*O-i*N-r*U)*W,t[2]=(v*x-g*S+m*b)*W,t[3]=(h*S-d*x-f*b)*W,t[4]=(l*A-a*N-c*I)*W,t[5]=(e*N-n*A+r*I)*W,t[6]=(g*M-p*x-m*y)*W,t[7]=(u*x-h*M+f*y)*W,t[8]=(a*O-o*A+c*T)*W,t[9]=(i*A-e*O-r*T)*W,t[10]=(p*S-v*M+m*_)*W,t[11]=(d*M-u*S-f*_)*W,t[12]=(o*I-a*U-l*T)*W,t[13]=(e*U-i*I+n*T)*W,t[14]=(v*y-p*b-g*_)*W,t[15]=(u*b-d*y+h*_)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,g=a*d,m=o*d,_=l*c,y=l*u,M=l*d,b=i.x,S=i.y,x=i.z;return n[0]=(1-(v+m))*b,n[1]=(f+M)*b,n[2]=(p-y)*b,n[3]=0,n[4]=(f-M)*S,n[5]=(1-(h+m))*S,n[6]=(g+_)*S,n[7]=0,n[8]=(p+y)*x,n[9]=(g-_)*x,n[10]=(1-(h+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Sr.set(n[0],n[1],n[2]).length(),o=Sr.set(n[4],n[5],n[6]).length(),l=Sr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),an.copy(this);let c=1/a,u=1/o,d=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,e.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-n),h=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Ni)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-n),h=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Ni)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};vh.prototype.isMatrix4=!0;var Ht=vh,Sr=new C,an=new Ht,Iv=new C(0,0,0),Lv=new C(1,1,1),rs=new C,xc=new C,Hi=new C,qp=new Ht,Xp=new He,Fi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:At("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dv=0,Yp=new C,br=new He,On=new Ht,_c=new C,Ga=new C,Nv=new C,Uv=new He,Zp=new C(1,0,0),Jp=new C(0,1,0),$p=new C(0,0,1),Kp={type:"added"},Fv={type:"removed"},Er={type:"childadded",child:null},bd={type:"childremoved",child:null},Ed=!0,Td=!0,Ce=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Fi,i=new He,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ht},normalMatrix:{value:new oe}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Ed,this.matrixWorldAutoUpdate=Td,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Zp,t)}rotateY(t){return this.rotateOnAxis(Jp,t)}rotateZ(t){return this.rotateOnAxis($p,t)}translateOnAxis(t,e){return Yp.copy(t).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zp,t)}translateY(t){return this.translateOnAxis(Jp,t)}translateZ(t){return this.translateOnAxis($p,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_c.copy(t):_c.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ga,_c,this.up):On.lookAt(_c,Ga,this.up),this.quaternion.setFromRotationMatrix(On),n&&(On.extractRotation(n.matrixWorld),br.setFromRotationMatrix(On),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kp),Er.child=t,this.dispatchEvent(Er),Er.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fv),bd.child=t,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kp),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,Nv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Uv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Me(Kt({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>Kt({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td=t}};Ce.DEFAULT_UP=new C(0,1,0);var hi=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ov={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function wd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=_e.workingColorSpace){if(t=jf(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wd(a,r,t+1/3),this.g=wd(a,r,t),this.b=wd(a,r,t-1/3)}return _e.colorSpaceToWorking(this,n),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&At("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:At("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);At("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):At("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return _e.workingToColorSpace(yi.copy(this),t),Math.round(ie(yi.r*255,0,255))*65536+Math.round(ie(yi.g*255,0,255))*256+Math.round(ie(yi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(yi.copy(this),e);let i=yi.r,n=yi.g,r=yi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(yi.copy(this),e),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=ke){_e.workingToColorSpace(yi.copy(this),t);let e=yi.r,i=yi.g,n=yi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(Ls),on.s===0&&(on.h=Ls.h),Ls.s===0&&(Ls.h=on.h);let i=no(on.h,Ls.h,e),n=no(on.s,Ls.s,e),r=no(on.l,Ls.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new ht;ht.NAMES=Q0;var go=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},vo=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ht(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new C,Bn=new C,Ad=new C,zn=new C,Tr=new C,wr=new C,Qp=new C,Rd=new C,Cd=new C,Pd=new C,Id=new fe,Ld=new fe,Dd=new fe,ps=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),Bn.subVectors(i,e),Ad.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Bn),l=ln.dot(Ad),c=Bn.dot(Bn),u=Bn.dot(Ad),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Id.setScalar(0),Ld.setScalar(0),Dd.setScalar(0),Id.fromBufferAttribute(t,e),Ld.fromBufferAttribute(t,i),Dd.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Id,r.x),a.addScaledVector(Ld,r.y),a.addScaledVector(Dd,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),Bn.subVectors(t,e),ln.cross(Bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),ln.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Tr.subVectors(n,i),wr.subVectors(r,i),Rd.subVectors(t,i);let l=Tr.dot(Rd),c=wr.dot(Rd);if(l<=0&&c<=0)return e.copy(i);Cd.subVectors(t,n);let u=Tr.dot(Cd),d=wr.dot(Cd);if(u>=0&&d<=u)return e.copy(n);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Tr,a);Pd.subVectors(t,r);let f=Tr.dot(Pd),p=wr.dot(Pd);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(wr,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Qp.subVectors(r,n),o=(d-u)/(d-u+(f-p)),e.copy(n).addScaledVector(Qp,o);let m=1/(g+v+h);return a=v*m,o=h*m,e.copy(i).addScaledVector(Tr,a).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yc.copy(i.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ka),Mc.subVectors(this.max,ka),Ar.subVectors(t.a,ka),Rr.subVectors(t.b,ka),Cr.subVectors(t.c,ka),!Nd(Bv,Ar,Rr,Cr,Mc)))return!1;as.subVectors(Rr,Ar),os.subVectors(Cr,Rr),Ds.subVectors(Ar,Cr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Ds.z,Ds.y,as.z,0,-as.x,os.z,0,-os.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-os.y,os.x,0,-Ds.y,Ds.x,0];return Nd(e,Ar,Rr,Cr,Mc)?(Sc.crossVectors(as,os),e=[Sc.x,Sc.y,Sc.z],Nd(e,Ar,Rr,Cr,Mc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new C,new C,new C,new C,new C,new C,new C,new C],cn=new C,yc=new ti,Ar=new C,Rr=new C,Cr=new C,as=new C,os=new C,Ds=new C,ka=new C,Mc=new C,Sc=new C,Ns=new C,Bv=[1,0,0,0,1,0,0,0,1];function Nd(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ns.fromArray(s,r);let o=n.x*Math.abs(Ns.x)+n.y*Math.abs(Ns.y)+n.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),u=i.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ze=new C,bc=new Q,zv=0,Ot=class extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}},vu=class extends Ot{constructor(t,e,i){super(new Int8Array(t),e,i)}},xu=class extends Ot{constructor(t,e,i){super(new Uint8Array(t),e,i)}},_u=class extends Ot{constructor(t,e,i){super(new Uint8ClampedArray(t),e,i)}},yu=class extends Ot{constructor(t,e,i){super(new Int16Array(t),e,i)}},Js=class extends Ot{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Mu=class extends Ot{constructor(t,e,i){super(new Int32Array(t),e,i)}},$s=class extends Ot{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Su=class extends Ot{constructor(t,e,i){typeof Float16Array!="undefined"?super(new Float16Array(t),e,i):(ui("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,i)),this.isFloat16BufferAttribute=!0}},Pt=class extends Ot{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hv=new ti,Wa=new C,Ud=new C,Je=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hv.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Wa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(Ud)),this.expandByPoint(Wa.copy(t.center).sub(Ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vv=0,Yi=new Ht,Fd=new Ce,Pr=new C,Vi=new ti,qa=new ti,bn=new C,Ec=new C,Tc=new C,Ft=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dv(t)?$s:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return Fd.lookAt(t),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&At("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ec.addVectors(this.boundingBox.min,Vi.min),Tc.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(Ec),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ec.addVectors(Vi.min,qa.min),Tc.addVectors(Vi.max,qa.max),Vi.expandByPoint(Ec),Vi.expandByPoint(Tc)):(Vi.expandByPoint(qa.min),Vi.expandByPoint(qa.max))}Vi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bn.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),bn.add(Pr)),n=Math.max(n,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new C,l[I]=new C;let u=new C,d=new C,h=new C,f=new Q,p=new Q,v=new Q,g=new C,m=new C;function _(I,A,U){c[I]=c[A]=c[U]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,A),h.fromBufferAttribute(i,U),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,U),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(O),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[I].add(g),o[A].add(g),o[U].add(g),l[I].add(m),l[A].add(m),l[U].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,A=y.length;I<A;++I){let U=y[I],O=U.start,N=U.count;for(let z=O,W=Math.min(t.count,O+N);z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new C,b=new C,S=new C,x=new C;function T(I){S.fromBufferAttribute(n,I),x.copy(S);let A=o[I];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),b.crossVectors(x,A);let O=b.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,A=i.count;I<A;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,d=new C;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new Ot(h,u,d)}if(this.index===null)return At("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function jp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=tn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ai=new C,Yn=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Hh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ai.fromBufferAttribute(this,e),Ai.applyMatrix4(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ai.fromBufferAttribute(this,e),Ai.applyNormalMatrix(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ai.fromBufferAttribute(this,e),Ai.transformDirection(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ot(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.data.array)}},Od=new C,Gv=new C,kv=new oe,Di=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Od.subVectors(i,e).cross(Gv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Od),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kv.getNormalMatrix(t),n=this.coplanarPoint(Od).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wv=0,Ke=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=ur,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=es,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){At(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){At(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends Ke{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,Xa=new C,Lr=new C,Dr=new C,Nr=new Q,Ya=new Q,j0=new Ht,wc=new C,Za=new C,Ac=new C,tm=new Q,Bd=new Q,em=new Q,xo=class extends Ce{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Ft;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ms(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Yn(i,3,0,!1)),Ir.setAttribute("uv",new Yn(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Rc(wc.set(-.5,-.5,0),Dr,a,Lr,n,r),Rc(Za.set(.5,-.5,0),Dr,a,Lr,n,r),Rc(Ac.set(.5,.5,0),Dr,a,Lr,n,r),tm.set(0,0),Bd.set(1,0),em.set(1,1);let o=t.ray.intersectTriangle(wc,Za,Ac,!1,Xa);if(o===null&&(Rc(Za.set(-.5,.5,0),Dr,a,Lr,n,r),Bd.set(0,1),o=t.ray.intersectTriangle(wc,Ac,Za,!1,Xa),o===null))return;let l=t.ray.origin.distanceTo(Xa);l<t.near||l>t.far||e.push({distance:l,point:Xa.clone(),uv:ps.getInterpolation(Xa,wc,Za,Ac,tm,Bd,em,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Rc(s,t,e,i,n,r){Nr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ya.x=r*Nr.x-n*Nr.y,Ya.y=n*Nr.x+r*Nr.y):Ya.copy(Nr),s.copy(t),s.x+=Ya.x,s.y+=Ya.y,s.applyMatrix4(j0)}var Cc=new C,im=new C,_o=class extends Ce{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Cc.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(Cc);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Cc.setFromMatrixPosition(t.matrixWorld),im.setFromMatrixPosition(this.matrixWorld);let i=Cc.distanceTo(im)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Vn=new C,zd=new C,Pc=new C,Ic=new C,Zn=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zd.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),Ic.copy(this.origin).sub(zd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pc),o=Ic.dot(this.direction),l=-Ic.dot(Pc),c=Ic.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(zd).addScaledVector(Pc,h),f}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),n=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,T,I,A,U,O,N,z,W,Z,G,$;if(M>=b&&M>=S?(I=l,O=d,W=p,$=m,l>=0?(x=c,T=u,A=h,U=f,N=v,z=g,Z=_,G=y):(x=u,T=c,A=f,U=h,N=g,z=v,Z=y,G=_)):b>=S?(I=c,O=h,W=v,$=_,c>=0?(x=u,T=l,A=f,U=d,N=g,z=p,Z=y,G=m):(x=l,T=u,A=d,U=f,N=p,z=g,Z=m,G=y)):(I=u,O=f,W=g,$=y,u>=0?(x=l,T=c,A=d,U=h,N=p,z=v,Z=m,G=_):(x=c,T=l,A=h,U=d,N=v,z=p,Z=_,G=m)),I===0)return null;let Y=x/I,tt=T/I,ct=1/I,bt=A-Y*O,X=U-tt*O,R=N-Y*W,rt=z-tt*W,Rt=Z-Y*$,Vt=G-tt*$,lt=Rt*rt-Vt*R,Wt=bt*Vt-X*Rt,Se=R*X-rt*bt;if(n){if(lt<0||Wt<0||Se<0)return null}else if((lt<0||Wt<0||Se<0)&&(lt>0||Wt>0||Se>0))return null;let qt=lt+Wt+Se;if(qt===0)return null;let ce=ct*(lt*O+Wt*W+Se*$);return(qt>0?ce<0:ce>0)?null:this.at(ce/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends Ke{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nm=new Ht,Us=new Zn,Lc=new Je,sm=new C,Dc=new C,Nc=new C,Uc=new C,rm=new C,am=new C,om=new C,Fc=new Q,Oc=new Q,Bc=new Q,Hd=new fe,zc=new fe,lm=new C,Hc=new C,Yt=class extends Ce{constructor(t=new Ft,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){zc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Hd.fromBufferAttribute(a[c],e),o?zc.addScaledVector(Hd,d):zc.addScaledVector(Hd.sub(i),d))}i.add(zc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Lc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Lc,sm)===null||Us.origin.distanceToSquared(sm)>(t.far-t.near)**2))&&(nm.copy(r).invert(),Us.copy(t.ray).applyMatrix4(nm),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,b=y;M<b;M+=3){let S=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);n=Vc(this,m,t,i,c,u,d,S,x,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);n=Vc(this,a,t,i,c,u,d,_,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,b=y;M<b;M+=3){let S=M,x=M+1,T=M+2;n=Vc(this,m,t,i,c,u,d,S,x,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,y=g+1,M=g+2;n=Vc(this,a,t,i,c,u,d,_,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function qv(s,t,e,i,n,r,a,o){let l;if(t.side===li?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ts,o),l===null)return null;Hc.copy(o),Hc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Hc);return c<e.near||c>e.far?null:{distance:c,point:Hc.clone(),object:s}}function Vc(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Dc),s.getVertexAttribute("position",l,Nc),s.getVertexAttribute("position",c,Uc);let u=qv(s,t,e,i,Dc,Nc,Uc,lm);if(u){let d=new C;ps.getBarycoord(lm,Dc,Nc,Uc,d),n&&(s.getVertexAttribute("uv",o,Fc),s.getVertexAttribute("uv",l,Oc),s.getVertexAttribute("uv",c,Bc),u.uv=new Q().addScaledVector(Fc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z)),r&&(s.getVertexAttribute("uv1",o,Fc),s.getVertexAttribute("uv1",l,Oc),s.getVertexAttribute("uv1",c,Bc),u.uv1=new Q().addScaledVector(Fc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z)),a&&(s.getVertexAttribute("normal",o,rm),s.getVertexAttribute("normal",l,am),s.getVertexAttribute("normal",c,om),u.normal=new C().addScaledVector(rm,d.x).addScaledVector(am,d.y).addScaledVector(om,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new C,materialIndex:0};ps.getNormal(Dc,Nc,Uc,h.normal),u.face=h,u.barycoord=d}return u}var Ja=new fe,cm=new fe,um=new fe,hm=new fe,$a=new fe,Gc=new C,Vd=new Je,dm=new Ht,Gd=new Zn,yo=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Je),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Gc),this.boundingSphere.expandByPoint(Gc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vd.copy(this.boundingSphere),Vd.applyMatrix4(n),t.ray.intersectsSphere(Vd)!==!1&&(dm.copy(n).invert(),Gd.copy(t.ray).applyMatrix4(dm),!(this.boundingBox!==null&&Gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&($a.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,$a),i.x=$a.x,i.y=$a.y,i.z=$a.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Of?this.bindMatrixInverse.copy(this.bindMatrix).invert():At("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;cm.fromBufferAttribute(n.attributes.skinIndex,t),um.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Ja.copy(e),e.set(0,0,0,0)):(Ja.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=um.getComponent(r);if(a!==0){let o=cm.getComponent(r);hm.copy(Ja).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(hm,a)}}return e.isVector4&&(e.w=Ja.w),e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},$e=class extends Fe{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Pe,u=Pe,d,h){super(null,a,o,l,c,u,n,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fm=new Ht,Xv=new Ht,Mo=class s{constructor(t=[],e=[]){this.uuid=tn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){At("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ht;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Xv;fm.multiplyMatrices(o,e[r]),fm.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new $e(e,t,t,di,ei);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(At("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},fi=class extends Ot{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new Ht,pm=new Ht,kc=[],mm=new ti,Yv=new Ht,Ka=new Yt,Qa=new Je,So=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),mm.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(mm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),Qa.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),t.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ur),pm.multiplyMatrices(i,Ur),Ka.matrixWorld=pm,Ka.raycast(t,kc);for(let a=0,o=kc.length;a<o;a++){let l=kc[a];l.instanceId=r,l.object=this,e.push(l)}kc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $e(new Float32Array(n*this.count),n,this.count,pr,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new Je,Zv=new Q(.5,.5),Wc=new C,An=class{constructor(t=new Di,e=new Di,i=new Di,n=new Di,r=new Di,a=new Di){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],y=r[13],M=r[14],b=r[15];if(n[0].setComponents(c-a,f-u,m-p,b-_).normalize(),n[1].setComponents(c+a,f+u,m+p,b+_).normalize(),n[2].setComponents(c+o,f+d,m+v,b+y).normalize(),n[3].setComponents(c-o,f-d,m-v,b-y).normalize(),i)n[4].setComponents(l,h,g,M).normalize(),n[5].setComponents(c-l,f-h,m-g,b-M).normalize();else if(n[4].setComponents(c-l,f-h,m-g,b-M).normalize(),e===Ni)n[5].setComponents(c+l,f+h,m+g,b+M).normalize();else if(e===ds)n[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=Zv.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Wc.x=n.normal.x>0?t.max.x:t.min.x,Wc.y=n.normal.y>0?t.max.y:t.min.y,Wc.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new Ht,Qr=class s{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new An),i[n].setFromProjectionMatrix(gm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new An),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};function Jv(s,t){return s-t}function $v(s,t){return s.z-t.z}function Kv(s,t){return t.z-s.z}var sf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Li=new Ht,Qv=new ht(1,1,1),jv=new An,tx=new Qr,qc=new ti,En=new Je,kd=new C,vm=new C,xm=new C,ex=new C,Wd=new sf,Mi=new Yt,Xc=[];function ix(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let a=0;a<i;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function Tn(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var bo=class extends Yt{constructor(t,e,i=e*2,n){super(new Ft,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,i=e[t-1];return i===void 0&&(i=this._createIndirectTexture(),e[t-1]=i),i}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new $e(e,t,t,Ea,Ii)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new $e(e,t,t,di,ei);this._matricesTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new $e(e,t,t,di,ei);i.colorSpace=_e.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(i*l),d=new Ot(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Ot(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Li),this.getBoundingBoxAt(r,qc).applyMatrix4(Li),t.union(qc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Li),this.getBoundingSphereAt(r,En).applyMatrix4(Li),t.union(En)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(n=zp(this._availableInstanceIds),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Li.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Qv.toArray(a.image.data,n*4),a.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?a.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=zp(this._availableGeometryIds),r[l]=n):(l=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(l,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(n&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let u in i.attributes){let d=e.getAttribute(u),h=i.getAttribute(u);ix(d,h,l);let f=d.itemSize;for(let p=d.count,v=c;p<v;p++){let g=l+p;for(let m=0;m<f;m++)h.setComponent(g,m,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(n){let u=o.indexStart,d=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=n?o.indexStart:o.vertexStart,o.count=n?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,Bp(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Bp(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=n[a],c=i[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,p=f.array,v=t-d;for(let g=u;g<u+h;g++)p[g]=p[g]+v;f.array.copyWithin(e,u,u+h),f.addUpdateRange(e,h),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let p=h[f],{array:v,itemSize:g}=p;v.copyWithin(t*g,u*g,(u+d)*g),p.addUpdateRange(t*g,d*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new ti,a=i.index,o=i.attributes.position;for(let l=n.start,c=n.start+n.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(kd.fromBufferAttribute(o,u))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new Je;this.getBoundingBoxAt(t,qc),qc.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let c=n.start,u=n.start+n.count;c<u;c++){let d=c;a&&(d=a.getX(d)),kd.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(kd))}r.radius=Math.sqrt(l),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(Jv);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);Tn(this._multiDrawCounts,n),Tn(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Tn(this._mergedDrawCounts,a),Tn(this._mergedDrawStarts,o),Tn(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Tn(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),Tn(u.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Tn(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ft,this._initializeGeometry(r));let a=this.geometry;r.index&&Tn(r.index.array,a.index.array);for(let o in r.attributes)Tn(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),En.copy(this.boundingSphere),En.applyMatrix4(r),t.ray.intersectsSphere(En)!==!1){Mi.material=this.material,Mi.geometry.index=a.index,Mi.geometry.attributes=a.attributes,Mi.geometry.boundingBox===null&&(Mi.geometry.boundingBox=new ti),Mi.geometry.boundingSphere===null&&(Mi.geometry.boundingSphere=new Je);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,u=n[c];Mi.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,Mi.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Mi.geometry.boundingBox),this.getBoundingSphereAt(c,Mi.geometry.boundingSphere),Mi.raycast(t,Xc);for(let d=0,h=Xc.length;d<h;d++){let f=Xc[d];f.object=this,f.batchId=o,e.push(f)}Xc.length=0}Mi.material=null,Mi.geometry.index=null,Mi.geometry.attributes={},Mi.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(i=>Me(Kt({},i),{boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(i=>Kt({},i)),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,i,n="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=t.isArrayCamera?tx:jv;g&&(t.isArrayCamera?_.setFromArrayCamera(t):(Li.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Li,t.coordinateSystem,t.reversedDepth)));let y=0,M=0;if(this.sortObjects){Li.copy(this.matrixWorld).invert(),vm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Li),xm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Li);for(let x=0,T=c.length;x<T;x++)if(c[x].visible&&c[x].active){let I=c[x].geometryIndex;this.getMatrixAt(x,Li),this.getBoundingSphereAt(I,En).applyMatrix4(Li);let A=!1;if(g&&(A=!_.intersectsSphere(En)),!A){let U=v[I],O=ex.subVectors(En.center,vm).dot(xm);Wd.push(U.start,U.count,O,x)}}let b=Wd.list,S=this.customSort;S===null?b.sort(i.transparent?Kv:$v):S.call(this,b,t);for(let x=0,T=b.length;x<T;x++){let I=b[x],A=I.start*o*l,U=I.count*l;n==="merged"?M>0&&h[M-1]===A&&f[M-1]===U?p[M-1]++:(h[M]=A,f[M]=U,p[M]=1,M++):(u[y]=A,d[y]=U),m[y]=I.index,y++}Wd.reset()}else for(let b=0,S=c.length;b<S;b++)if(c[b].visible&&c[b].active){let x=c[b].geometryIndex,T=!1;if(g&&(this.getMatrixAt(b,Li),this.getBoundingSphereAt(x,En).applyMatrix4(Li),T=!_.intersectsSphere(En)),!T){let I=v[x],A=I.start*o*l,U=I.count*l;n==="merged"?M>0&&h[M-1]===A&&f[M-1]===U?p[M-1]++:(h[M]=A,f[M]=U,p[M]=1,M++):(u[y]=A,d[y]=U),m[y]=b,y++}}r.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,i,n,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,n,r)}onBeforeShadow(t,e,i,n,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(n,r,a)}},oi=class extends Ke{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bu=new C,Eu=new C,_m=new Ht,ja=new Zn,Yc=new Je,qd=new C,ym=new C,fn=class extends Ce{constructor(t=new Ft,e=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)bu.fromBufferAttribute(e,n-1),Eu.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=bu.distanceTo(Eu);t.setAttribute("lineDistance",new Pt(i,1))}else At("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(n),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;_m.copy(n).invert(),ja.copy(t.ray).applyMatrix4(_m);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=u.getX(v),_=u.getX(v+1),y=Zc(this,t,ja,l,m,_,v);y&&e.push(y)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),m=Zc(this,t,ja,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=Zc(this,t,ja,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Zc(this,t,ja,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zc(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(bu.fromBufferAttribute(o,n),Eu.fromBufferAttribute(o,r),e.distanceSqToSegment(bu,Eu,qd,ym)>i)return;qd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qd);if(!(c<t.near||c>t.far))return{distance:c,point:ym.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Mm=new C,Sm=new C,Ri=class extends fn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Mm.fromBufferAttribute(e,n),Sm.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Mm.distanceTo(Sm);t.setAttribute("lineDistance",new Pt(i,1))}else At("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends fn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends Ke{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bm=new Ht,rf=new Zn,Jc=new Je,$c=new C,Ks=class extends Ce{constructor(t=new Ft,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(n),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;bm.copy(n).invert(),rf.copy(t.ray).applyMatrix4(bm);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let g=c.getX(p);$c.fromBufferAttribute(d,g),Em($c,g,l,n,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)$c.fromBufferAttribute(d,p),Em($c,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Em(s,t,e,i,n,r,a){let o=rf.distanceSqToPoint(s);if(o<e){let l=new C;rf.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var To=class extends Fe{constructor(t,e,i,n,r=le,a=le,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Tu=class extends To{constructor(t,e,i,n,r,a,o,l){super({},t,e,i,n,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},ta=class extends Fe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Pe,this.minFilter=Pe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Gi(Object.assign({},t.image)),this}},Qs=class extends Fe{constructor(t=[],e,i,n,r,a,o,l,c,u,d,h){super(null,a,o,l,c,u,n,r,d,h),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},wu=class extends Qs{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=ci,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Au=class extends Qs{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,ji),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},gs=class extends Fe{constructor(t=[],e=ji,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends Fe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ru=class extends Fe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=t?t.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Ki=class extends Fe{constructor(t,e,i=Ii,n,r,a,o=Pe,l=Pe,c,u=dn,d=1){if(u!==dn&&u!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Ki{constructor(t,e=Ii,i=ji,n,r,a=Pe,o=Pe,l,c=dn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class s extends Ft{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function p(v,g,m,_,y,M,b,S,x,T,I){let A=M/x,U=b/T,O=M/2,N=b/2,z=S/2,W=x+1,Z=T+1,G=0,$=0,Y=new C;for(let tt=0;tt<Z;tt++){let ct=tt*U-N;for(let bt=0;bt<W;bt++){let X=bt*A-O;Y[v]=X*_,Y[g]=ct*y,Y[m]=z,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(bt/x),d.push(1-tt/T),G+=1}}for(let tt=0;tt<T;tt++)for(let ct=0;ct<x;ct++){let bt=h+ct+W*tt,X=h+ct+W*(tt+1),R=h+(ct+1)+W*(tt+1),rt=h+(ct+1)+W*tt;l.push(bt,X,rt),l.push(X,R,rt),$+=6}o.addGroup(f,$,I),f+=$,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pn=class s extends Ft{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,p=i*2+r,v=n+1,g=new C,m=new C;for(let _=0;_<=p;_++){let y=0,M=0,b=0,S=0;if(_<=i){let I=_/i,A=I*Math.PI/2;M=-u-t*Math.cos(A),b=t*Math.sin(A),S=-t*Math.cos(A),y=I*d}else if(_<=i+r){let I=(_-i)/r;M=-u+I*e,b=t,S=0,y=d+I*h}else{let I=(_-i-r)/i,A=I*Math.PI/2;M=u+t*Math.sin(A),b=t*Math.cos(A),S=t*Math.sin(A),y=d+h+I*d}let x=Math.max(0,Math.min(1,y/f)),T=0;_===0?T=-.5/n:_===p&&(T=.5/n);for(let I=0;I<=n;I++){let A=I/n,U=A*Math.PI*2,O=Math.sin(U),N=Math.cos(U);m.x=-b*N,m.y=M,m.z=b*O,o.push(m.x,m.y,m.z),g.set(-b*N,S,b*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+T,x)}if(_>0){let I=(_-1)*v;for(let A=0;A<n;A++){let U=I+A,O=I+A+1,N=_*v+A,z=_*v+A+1;a.push(U,O,N),a.push(O,z,N)}}}this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wo=class s extends Ft{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,u=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class s extends Ft{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],g=i/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(f,2));function _(){let M=new C,b=new C,S=0,x=(e-t)/i;for(let T=0;T<=r;T++){let I=[],A=T/r,U=A*(e-t)+t;for(let O=0;O<=n;O++){let N=O/n,z=N*l+o,W=Math.sin(z),Z=Math.cos(z);b.x=U*W,b.y=-A*i+g,b.z=U*Z,d.push(b.x,b.y,b.z),M.set(W,x,Z).normalize(),h.push(M.x,M.y,M.z),f.push(N,1-A),I.push(p++)}v.push(I)}for(let T=0;T<n;T++)for(let I=0;I<r;I++){let A=v[I][T],U=v[I+1][T],O=v[I+1][T+1],N=v[I][T+1];(t>0||I!==0)&&(u.push(A,U,N),S+=3),(e>0||I!==r-1)&&(u.push(U,O,N),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let b=p,S=new Q,x=new C,T=0,I=M===!0?t:e,A=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,g*A,0),h.push(0,A,0),f.push(.5,.5),p++;let U=p;for(let O=0;O<=n;O++){let z=O/n*l+o,W=Math.cos(z),Z=Math.sin(z);x.x=I*Z,x.y=g*A,x.z=I*W,d.push(x.x,x.y,x.z),h.push(0,A,0),S.x=W*.5+.5,S.y=Z*.5*A+.5,f.push(S.x,S.y),p++}for(let O=0;O<n;O++){let N=b+O,z=U+O;M===!0?u.push(z,z+1,N):u.push(z+1,z,N),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class s extends qi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class s extends Ft{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new C,M=new C,b=new C;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],M),f(e[S+2],b),l(y,M,b,_)}function l(_,y,M,b){let S=b+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let I=_.clone().lerp(M,T/S),A=y.clone().lerp(M,T/S),U=S-T;for(let O=0;O<=U;O++)O===0&&T===S?x[T][O]=I:x[T][O]=I.clone().lerp(A,O/U)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let A=Math.floor(I/2);I%2===0?(h(x[T][A+1]),h(x[T+1][A]),h(x[T][A])):(h(x[T][A+1]),h(x[T+1][A+1]),h(x[T+1][A]))}}function c(_){let y=new C;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let _=new C;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=g(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;a.push(M,1-b)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],b=a[_+4],S=Math.max(y,M,b),x=Math.min(y,M,b);S>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new C,y=new C,M=new C,b=new C,S=new Q,x=new Q,T=new Q;for(let I=0,A=0;I<r.length;I+=9,A+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),T.set(a[A+4],a[A+5]),b.copy(_).add(y).add(M).divideScalar(3);let U=g(b);v(S,A+0,_,U),v(x,A+2,y,U),v(T,A+4,M,U)}}function v(_,y,M,b){b<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ao=class s extends $n{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Kc=new C,Qc=new C,Xd=new C,jc=new ps,Ro=class extends Ft{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(ks*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=jc;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),jc.getNormal(Xd),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let y=(_+1)%3,M=d[_],b=d[y],S=jc[u[_]],x=jc[u[y]],T=`${M}_${b}`,I=`${b}_${M}`,A=h.get(I);A?(Xd.dot(A.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(x.x,x.y,x.z)),h.set(I,null)):h.has(T)||h.set(T,{index0:c[_],index1:c[y],normal:Xd.clone()})}}for(let p of h.values())if(p){let{index0:v,index1:g}=p;Kc.fromBufferAttribute(o,v),Qc.fromBufferAttribute(o,g),f.push(Kc.x,Kc.y,Kc.z),f.push(Qc.x,Qc.y,Qc.z)}this.setAttribute("position",new Pt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){At("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let u=i[n],h=i[n+1]-u,f=(a-u)/h;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Q:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Ht;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),d=Math.abs(n[0].y),h=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ie(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends Oi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Q){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends js{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function np(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,n(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Tm=new C,wm=new C,Yd=new np,Zd=new np,Jd=new np,Po=class extends Oi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%r]:(wm.subVectors(n[0],n[1]).add(n[0]),c=wm);let d=n[o%r],h=n[(o+1)%r];if(this.closed||o+2<r?u=n[(o+2)%r]:(Tm.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=Tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Yd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,g),Zd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,g),Jd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Zd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Jd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Yd.calc(l),Zd.calc(l),Jd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Am(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function nx(s,t){let e=1-s;return e*e*t}function sx(s,t){return 2*(1-s)*s*t}function rx(s,t){return s*s*t}function so(s,t,e,i){return nx(s,t)+sx(s,e)+rx(s,i)}function ax(s,t){let e=1-s;return e*e*e*t}function ox(s,t){let e=1-s;return 3*e*e*s*t}function lx(s,t){return 3*(1-s)*s*s*t}function cx(s,t){return s*s*s*t}function ro(s,t,e,i,n){return ax(s,t)+ox(s,e)+lx(s,i)+cx(s,n)}var na=class extends Oi{constructor(t=new Q,e=new Q,i=new Q,n=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Q){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ro(t,n.x,r.x,a.x,o.x),ro(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Oi{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ro(t,n.x,r.x,a.x,o.x),ro(t,n.y,r.y,a.y,o.y),ro(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Oi{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Oi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Oi{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(so(t,n.x,r.x,a.x),so(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Oi{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(so(t,n.x,r.x,a.x),so(t,n.y,r.y,a.y),so(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Am(o,l.x,c.x,u.x,d.x),Am(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Q().fromArray(n))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:na,CubicBezierCurve3:Io,EllipseCurve:js,LineCurve:sa,LineCurve3:Lo,QuadraticBezierCurve:ra,QuadraticBezierCurve3:aa,SplineCurve:oa}),Do=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xs=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sa(this.currentPoint.clone(),new Q(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new ra(this.currentPoint.clone(),new Q(t,e),new Q(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new na(this.currentPoint.clone(),new Q(t,e),new Q(i,n),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new js(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_s=class extends xs{constructor(t){super(t),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new xs().fromJSON(n))}return this}};function ux(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=tg(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=mx(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let h=e;h<n;h+=e){let f=s[h],p=s[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return No(r,a,e,o,l,c,0),a}function tg(s,t,e,i,n){let r;if(n===wx(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Rm(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Rm(a/i|0,s[a],s[a+1],r);return r&&la(r,r.next)&&(Fo(r),r=r.next),r}function tr(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(la(e,e.next)||ze(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(s,t,e,i,n,r,a){if(!s)return;!a&&r&&yx(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?dx(s,i,n,r):hx(s)){t.push(l.i,s.i,c.i),Fo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=fx(tr(s),t),No(s,t,e,i,n,r,2)):a===2&&px(s,t,e,i,n,r):No(tr(s),t,e,i,n,r,1);break}}}function hx(s){let t=s.prev,e=s,i=s.next;if(ze(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(n,r,a),d=Math.min(o,l,c),h=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&to(n,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dx(s,t,e,i){let n=s.prev,r=s,a=s.next;if(ze(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,u=n.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),v=Math.max(o,l,c),g=Math.max(u,d,h),m=af(f,p,t,e,i),_=af(v,g,t,e,i),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&to(o,u,l,d,c,h,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&to(o,u,l,d,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&to(o,u,l,d,c,h,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&to(o,u,l,d,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fx(s,t){let e=s;do{let i=e.prev,n=e.next.next;!la(i,n)&&ig(i,e,e.next,n)&&Uo(i,n)&&Uo(n,i)&&(t.push(i.i,e.i,n.i),Fo(e),Fo(e.next),e=s=n),e=e.next}while(e!==s);return tr(e)}function px(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bx(a,o)){let l=ng(a,o);a=tr(a,a.next),l=tr(l,l.next),No(a,t,e,i,n,r,0),No(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function mx(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=tg(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Sx(c))}n.sort(gx);for(let r=0;r<n.length;r++)e=vx(n[r],e);return e}function gx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function vx(s,t){let e=xx(s,t);if(!e)return t;let i=ng(e,s);return tr(i,i.next),tr(e,e.next)}function xx(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(la(s,e))return e;do{if(la(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&eg(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);Uo(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&_x(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function _x(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function yx(s,t,e,i){let n=s;do n.z===0&&(n.z=af(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Mx(n)}function Mx(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function af(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Sx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function eg(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function to(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&eg(s,t,e,i,n,r,a,o)}function bx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ex(s,t)&&(Uo(s,t)&&Uo(t,s)&&Tx(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||la(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function la(s,t){return s.x===t.x&&s.y===t.y}function ig(s,t,e,i){let n=eu(ze(s,t,e)),r=eu(ze(s,t,i)),a=eu(ze(e,i,s)),o=eu(ze(e,i,t));return!!(n!==r&&a!==o||n===0&&tu(s,e,t)||r===0&&tu(s,i,t)||a===0&&tu(e,s,i)||o===0&&tu(e,t,i))}function tu(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function eu(s){return s>0?1:s<0?-1:0}function Ex(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ig(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Uo(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function Tx(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function ng(s,t){let e=of(s.i,s.x,s.y),i=of(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Rm(s,t,e,i){let n=of(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Fo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function of(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wx(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var lf=class{static triangulate(t,e,i=2){return ux(t,e,i)}},Zi=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Cm(t),Pm(i,t);let a=t.length;e.forEach(Cm);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Pm(i,e[l]);let o=lf.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Oo=class s extends Ft{constructor(t=new _s([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Pt(n,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ax,y,M=!1,b,S,x,T;if(m){y=m.getSpacedPoints(u),M=!0,h=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,nt),S=new C,x=new C,T=new C}h||(g=0,f=0,p=0,v=0);let I=o.extractPoints(c),A=I.shape,U=I.holes;!Zi.isClockWise(A)&&(A=A.reverse());for(let nt=0,xt=U.length;nt<xt;nt++){let dt=U[nt];Zi.isClockWise(dt)&&(U[nt]=dt.reverse())}function N(nt){let dt=10000000000000001e-36,Lt=nt[0];for(let St=1;St<=nt.length;St++){let ne=St%nt.length,Xt=nt[ne],re=Xt.x-Lt.x,xe=Xt.y-Lt.y,Bt=re*re+xe*xe,F=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Lt.x),Math.abs(Lt.y)),be=dt*F*F;if(Bt<=be){nt.splice(ne,1),St--;continue}Lt=Xt}}N(A),U.forEach(N);let z=U.length,W=A;for(let nt=0;nt<z;nt++){let xt=U[nt];A=A.concat(xt)}function Z(nt,xt,dt){return xt||kt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(xt,dt)}let G=A.length;function $(nt,xt,dt){let Lt,St,ne,Xt=nt.x-xt.x,re=nt.y-xt.y,xe=dt.x-nt.x,Bt=dt.y-nt.y,F=Xt*Xt+re*re,be=Xt*Bt-re*xe;if(Math.abs(be)>Number.EPSILON){let de=Math.sqrt(F),Ee=Math.sqrt(xe*xe+Bt*Bt),ut=xt.x-re/de,Ne=xt.y+Xt/de,$t=dt.x-Bt/Ee,te=dt.y+xe/Ee,P=(($t-ut)*Bt-(te-Ne)*xe)/(Xt*Bt-re*xe);Lt=ut+Xt*P-nt.x,St=Ne+re*P-nt.y;let w=Lt*Lt+St*St;if(w<=2)return new Q(Lt,St);ne=Math.sqrt(w/2)}else{let de=!1;Xt>Number.EPSILON?xe>Number.EPSILON&&(de=!0):Xt<-Number.EPSILON?xe<-Number.EPSILON&&(de=!0):Math.sign(re)===Math.sign(Bt)&&(de=!0),de?(Lt=-re,St=Xt,ne=Math.sqrt(F)):(Lt=Xt,St=re,ne=Math.sqrt(F/2))}return new Q(Lt/ne,St/ne)}let Y=[];for(let nt=0,xt=W.length,dt=xt-1,Lt=nt+1;nt<xt;nt++,dt++,Lt++)dt===xt&&(dt=0),Lt===xt&&(Lt=0),Y[nt]=$(W[nt],W[dt],W[Lt]);let tt=[],ct,bt=Y.concat();for(let nt=0,xt=z;nt<xt;nt++){let dt=U[nt];ct=[];for(let Lt=0,St=dt.length,ne=St-1,Xt=Lt+1;Lt<St;Lt++,ne++,Xt++)ne===St&&(ne=0),Xt===St&&(Xt=0),ct[Lt]=$(dt[Lt],dt[ne],dt[Xt]);tt.push(ct),bt=bt.concat(ct)}let X;if(g===0)X=Zi.triangulateShape(W,U);else{let nt=[],xt=[];for(let dt=0;dt<g;dt++){let Lt=dt/g,St=f*Math.cos(Lt*Math.PI/2),ne=p*Math.sin(Lt*Math.PI/2)+v;for(let Xt=0,re=W.length;Xt<re;Xt++){let xe=Z(W[Xt],Y[Xt],ne);Wt(xe.x,xe.y,-St),Lt===0&&nt.push(xe)}for(let Xt=0,re=z;Xt<re;Xt++){let xe=U[Xt];ct=tt[Xt];let Bt=[];for(let F=0,be=xe.length;F<be;F++){let de=Z(xe[F],ct[F],ne);Wt(de.x,de.y,-St),Lt===0&&Bt.push(de)}Lt===0&&xt.push(Bt)}}X=Zi.triangulateShape(nt,xt)}let R=X.length,rt=p+v;for(let nt=0;nt<G;nt++){let xt=h?Z(A[nt],bt[nt],rt):A[nt];M?(x.copy(b.normals[0]).multiplyScalar(xt.x),S.copy(b.binormals[0]).multiplyScalar(xt.y),T.copy(y[0]).add(x).add(S),Wt(T.x,T.y,T.z)):Wt(xt.x,xt.y,0)}for(let nt=1;nt<=u;nt++)for(let xt=0;xt<G;xt++){let dt=h?Z(A[xt],bt[xt],rt):A[xt];M?(x.copy(b.normals[nt]).multiplyScalar(dt.x),S.copy(b.binormals[nt]).multiplyScalar(dt.y),T.copy(y[nt]).add(x).add(S),Wt(T.x,T.y,T.z)):Wt(dt.x,dt.y,d/u*nt)}for(let nt=g-1;nt>=0;nt--){let xt=nt/g,dt=f*Math.cos(xt*Math.PI/2),Lt=p*Math.sin(xt*Math.PI/2)+v;for(let St=0,ne=W.length;St<ne;St++){let Xt=Z(W[St],Y[St],Lt);Wt(Xt.x,Xt.y,d+dt)}for(let St=0,ne=U.length;St<ne;St++){let Xt=U[St];ct=tt[St];for(let re=0,xe=Xt.length;re<xe;re++){let Bt=Z(Xt[re],ct[re],Lt);M?Wt(Bt.x,Bt.y+y[u-1].y,y[u-1].x+dt):Wt(Bt.x,Bt.y,d+dt)}}}Rt(),Vt();function Rt(){let nt=n.length/3;if(h){let xt=0,dt=G*xt;for(let Lt=0;Lt<R;Lt++){let St=X[Lt];Se(St[2]+dt,St[1]+dt,St[0]+dt)}xt=u+g*2,dt=G*xt;for(let Lt=0;Lt<R;Lt++){let St=X[Lt];Se(St[0]+dt,St[1]+dt,St[2]+dt)}}else{for(let xt=0;xt<R;xt++){let dt=X[xt];Se(dt[2],dt[1],dt[0])}for(let xt=0;xt<R;xt++){let dt=X[xt];Se(dt[0]+G*u,dt[1]+G*u,dt[2]+G*u)}}i.addGroup(nt,n.length/3-nt,0)}function Vt(){let nt=n.length/3,xt=0;lt(W,xt),xt+=W.length;for(let dt=0,Lt=U.length;dt<Lt;dt++){let St=U[dt];lt(St,xt),xt+=St.length}i.addGroup(nt,n.length/3-nt,1)}function lt(nt,xt){let dt=nt.length;for(;--dt>=0;){let Lt=dt,St=dt-1;St<0&&(St=nt.length-1);for(let ne=0,Xt=u+g*2;ne<Xt;ne++){let re=G*ne,xe=G*(ne+1),Bt=xt+Lt+re,F=xt+St+re,be=xt+St+xe,de=xt+Lt+xe;qt(Bt,F,be,de)}}}function Wt(nt,xt,dt){l.push(nt),l.push(xt),l.push(dt)}function Se(nt,xt,dt){ce(nt),ce(xt),ce(dt);let Lt=n.length/3,St=_.generateTopUV(i,n,Lt-3,Lt-2,Lt-1);jt(St[0]),jt(St[1]),jt(St[2])}function qt(nt,xt,dt,Lt){ce(nt),ce(xt),ce(Lt),ce(xt),ce(dt),ce(Lt);let St=n.length/3,ne=_.generateSideWallUV(i,n,St-6,St-3,St-2,St-1);jt(ne[0]),jt(ne[1]),jt(ne[3]),jt(ne[1]),jt(ne[2]),jt(ne[3])}function ce(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function jt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Rx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Cu[n.type]().fromJSON(n)),new s(i,t.options)}},Ax={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],u=t[n*3+1];return[new Q(r,a),new Q(o,l),new Q(c,u)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-d),new Q(h,1-p),new Q(v,1-m)]:[new Q(o,1-l),new Q(u,1-d),new Q(f,1-p),new Q(g,1-m)]}};function Rx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bo=class s extends $n{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},zo=class s extends Ft{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ie(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new C,h=new Q,f=new C,p=new C,v=new C,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){let y=i+_*u*n,M=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*M,d.y=t[S].y,d.z=t[S].x*b,a.push(d.x,d.y,d.z),h.x=_/e,h.y=S/(t.length-1),o.push(h.x,h.y);let x=l[3*S+0]*M,T=l[3*S+1],I=l[3*S+0]*b;c.push(x,T,I)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,b=M,S=M+t.length,x=M+t.length+1,T=M+1;r.push(b,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ca=class s extends $n{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},bi=class s extends Ft{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*h-a;for(let y=0;y<c;y++){let M=y*d-r;p.push(M,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),b=_+1+c*(m+1),S=_+1+c*m;f.push(y,M,S),f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class s extends Ft{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/n,f=new C,p=new Q;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<n;v++){let g=v*(i+1);for(let m=0;m<i;m++){let _=m+g,y=_,M=_+i+1,b=_+i+2,S=_+1;o.push(y,M,S),o.push(M,b,S)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class s extends Ft{constructor(t=new _s([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Pt(n,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function c(u){let d=n.length/3,h=u.extractPoints(e),f=h.shape,p=h.holes;Zi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Zi.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=Zi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],y=_[0]+d,M=_[1]+d,b=_[2]+d;i.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cx(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function Cx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var Rn=class s extends Ft{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,M=a+y*o,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let I=T/e,A=n+I*r;d.x=-S*Math.cos(A),d.y=b,d.z=S*Math.sin(A),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),g.push(I+x,1-y),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=u[m][_+1],M=u[m][_],b=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&f.push(y,M,S),(m!==i-1||l<Math.PI)&&f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Vo=class s extends $n{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Go=class s extends Ft{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=n;m++){let _=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(m/n),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let m=(n+1)*v+g-1,_=(n+1)*(v-1)+g-1,y=(n+1)*(v-1)+g,M=(n+1)*v+g;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ko=class s extends Ft{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],u=[],d=new C,h=new C,f=new C,p=new C,v=new C,g=new C,m=new C;for(let y=0;y<=i;++y){let M=y/i*r*Math.PI*2;_(M,r,a,t,f),_(M+.01,r,a,t,p),g.subVectors(p,f),m.addVectors(p,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let b=0;b<=n;++b){let S=b/n*Math.PI*2,x=-e*Math.cos(S),T=e*Math.sin(S);d.x=f.x+(x*m.x+T*v.x),d.y=f.y+(x*m.y+T*v.y),d.z=f.z+(x*m.z+T*v.z),l.push(d.x,d.y,d.z),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(y/i),u.push(b/n)}}for(let y=1;y<=i;y++)for(let M=1;M<=n;M++){let b=(n+1)*(y-1)+(M-1),S=(n+1)*y+(M-1),x=(n+1)*y+M,T=(n+1)*(y-1)+M;o.push(b,S,T),o.push(S,x,T)}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2));function _(y,M,b,S,x){let T=Math.cos(y),I=Math.sin(y),A=b/M*y,U=Math.cos(A);x.x=S*(2+U)*.5*T,x.y=S*(2+U)*I*.5,x.z=S*Math.sin(A)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Wo=class s extends Ft{constructor(t=new aa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new Q,u=new C,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){u=t.getPointAt(y/e,u);let M=a.normals[y],b=a.binormals[y];for(let S=0;S<=n;S++){let x=S/n*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+T*b.x,l.y=I*M.y+T*b.y,l.z=I*M.z+T*b.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=n;M++){let b=(n+1)*(y-1)+(M-1),S=(n+1)*y+(M-1),x=(n+1)*y+M,T=(n+1)*(y-1)+M;p.push(b,S,T),p.push(S,x,T)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=n;M++)c.x=y/e,c.y=M/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},qo=class extends Ft{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new C,r=new C;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,v=Math.min(o.count,h+f);p<v;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Im(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),Im(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Im(s,t,e){let i=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(i)===!0||e.has(n)===!0?!1:(e.add(i),e.add(n),!0)}var Lm=Object.freeze({__proto__:null,BoxGeometry:Wi,CapsuleGeometry:pn,CircleGeometry:wo,ConeGeometry:vs,CylinderGeometry:qi,DodecahedronGeometry:Ao,EdgesGeometry:Ro,ExtrudeGeometry:Oo,IcosahedronGeometry:Bo,LatheGeometry:zo,OctahedronGeometry:ca,PlaneGeometry:bi,PolyhedronGeometry:$n,RingGeometry:er,ShapeGeometry:Ho,SphereGeometry:Rn,TetrahedronGeometry:Vo,TorusGeometry:Go,TorusKnotGeometry:ko,TubeGeometry:Wo,WireframeGeometry:qo}),Xo=class extends Ke{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function mr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Dm(n))n.isRenderTargetTexture?(At("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Dm(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ei(s){let t={};for(let e=0;e<s.length;e++){let i=mr(s[e]);for(let n in i)t[n]=i[n]}return t}function Dm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Px(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var rp={clone:mr,merge:Ei},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ae=class extends Ke{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ht().setHex(n.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ys=class extends Ke{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ir=class extends ys{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Yo=class extends Ke{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ht(16777215),this.specular=new ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zo=class extends Ke{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ht(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jo=class extends Ke{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},$o=class extends Ke{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ms=class extends Ke{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends Ke{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ko=class extends Ke{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ht(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dn,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends oi{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function un(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Gr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function sg(s){function t(n,r){return s[n]-s[r]}let e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function cf(s,t,e){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)n[a++]=s[o+l]}return n}function rg(s,t,e,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=s[n++];while(r!==void 0)}function Dx(s,t,e,i,n=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*n;if(!(p<e||p>=i)){d.push(c.times[f]);for(let v=0;v<u;++v)h.push(c.values[f*u+v])}}d.length!==0&&(c.times=un(d,c.times.constructor),c.values=un(h,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Nx(s,t=0,e=s,i=30){i<=0&&(i=30);let n=e.tracks.length,r=t/i;for(let a=0;a<n;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let u=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let p=o.times.length-1,v;if(r<=o.times[0]){let m=u,_=d-u;v=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*d+u,_=m+d-u;v=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),v=m.resultBuffer.slice()}l==="quaternion"&&new He().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let _=0;_<f;_+=4){let y=m*f+_;He.multiplyQuaternionsFlat(c.values,y,v,0,c.values,y)}else{let _=m*f+h,y=f-h*2;for(let M=0;M<y;++M)c.values[_+M]-=v[M]}}return s.blendMode=Nh,s}var Pu=class{static convertArray(t,e){return un(t,e)}static isTypedArray(t){return X0(t)}static hasTangents(t){return Gr(t)}static getKeyframeOrder(t){return sg(t)}static sortedArray(t,e,i){return cf(t,e,i)}static flattenJSON(t,e,i,n){rg(t,e,i,n)}static subclip(t,e,i,n,r=30){return Dx(t,e,i,n,r)}static makeClipAdditive(t,e=0,i=t,n=30){return Nx(t,e,i,n)}},Kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:us,endingEnd:us}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case hs:r=t,o=2*e-i;break;case qr:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hs:a=t,l=2*i-e;break;case qr:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,y=(-1-f)*g+(1.5+f)*v+.5*p,M=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[u+b]+_*a[c+b]+y*a[l+b]+M*a[d+b];return r}},da=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(n-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},tl=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Kn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(n-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*h+p*2,_=d[m],y=d[m+1],M=t*h+p*2,b=u[M],S=u[M+1],x=Fx(i,e,_,b,n);r[p]=ag(x,v,y,S,g)}return r}};function ag(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ux(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Fx(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=ag(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ux(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=un(e,this.TimeBufferType),this.values=un(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:un(t.times,Array),values:un(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Gr(t.settings)&&(i.settings={inTangents:un(t.settings.inTangents,Array),outTangents:un(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break;case fu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return At("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return fu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Gr(this.settings)&&(Nm(this.settings.inTangents,t),Nm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Gr(this.settings)&&(Um(this.settings.inTangents,t),Um(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&X0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Gr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nm(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Um(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=po;var Cn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Cn.prototype.ValueTypeName="bool";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=Wr;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Ci{constructor(t,e,i,n){super(t,e,i,n)}};fa.prototype.ValueTypeName="color";var nr=class extends Ci{constructor(t,e,i,n){super(t,e,i,n)}};nr.prototype.ValueTypeName="number";var il=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let u=c+o;c!==u;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},sr=class extends Ci{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=Wr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Ci{constructor(t,e,i,n){super(t,e,i,n)}};pa.prototype.ValueTypeName="vector";var Ss=class{constructor(t="",e=-1,i=[],n=ec){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Bx(i[a]).scale(n));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(Ci.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(t,e,i,n){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=sg(l);l=cf(l,1,u),c=cf(c,1,u),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new nr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=n[d];h||(n[d]=h=[]),h.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,n=t.length;i!==n;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ox(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return pa;case"color":return fa;case"quaternion":return sr;case"bool":case"boolean":return Cn;case"string":return Pn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ox(s.type);if(s.times===void 0){let i=[],n=[];rg(s.keys,i,n,"value"),s.times=i,s.values=n}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Gr(s.settings)&&(e.settings={inTangents:un(s.settings.inTangents,Float32Array),outTangents:un(s.settings.outTangents,Float32Array)}),e}var hn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Fm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Fm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Fm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}var ma=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new ma,pi=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gn={},uf=class extends Error{constructor(t,e){super(t),this.response=e}},Qi=class extends pi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=hn.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Gn[t]!==void 0){Gn[t].push({onLoad:e,onProgress:i,onError:n});return}Gn[t]=[],Gn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&At("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=Gn[t],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,v=0,g=new ReadableStream({start(m){_();function _(){d.read().then(({done:y,value:M})=>{if(y)m.close();else{v+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,x=u.length;S<x;S++){let T=u[S];T.onProgress&&T.onProgress(b)}m.enqueue(M),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{hn.add(`file:${t}`,c);let u=Gn[t];delete Gn[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Gn[t];if(u===void 0)throw this.manager.itemError(t),c;delete Gn[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Iu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new Qi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):kt(l),r.manager.itemError(t)}},i,n)}parse(t){let e=[];for(let i=0;i<t.length;i++){let n=Ss.parse(t[i]);e.push(n)}return e}},Lu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=[],o=new Qs,l=new Qi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(d){l.load(t[d],function(h){let f=r.parse(h,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=le),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},i,n)}if(Array.isArray(t))for(let d=0,h=t.length;d<h;++d)u(d);else l.load(t,function(d){let h=r.parse(d,!0);if(h.isCubemap){let f=h.mipmaps.length/h.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let v=0;v<h.mipmapCount;v++)a[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+v]),a[p].format=h.format,a[p].width=h.width,a[p].height=h.height}o.image=a}else o.image.width=h.width,o.image.height=h.height,o.mipmaps=h.mipmaps;h.mipmapCount===1&&(o.minFilter=le),o.format=h.format,o.needsUpdate=!0,e&&e(o)},i,n);return o}},Fr=new WeakMap,bs=class extends pi{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=hn.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Fr.get(a);d===void 0&&(d=[],Fr.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=Yr("img");function l(){u(),e&&e(this);let d=Fr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function c(d){u(),n&&n(d),hn.remove(`image:${t}`);let h=Fr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hn.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Du=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=new gs;r.colorSpace=ke;let a=new bs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,n)}for(let c=0;c<t.length;++c)l(c);return r}},Nu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new $e,o=new Qi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(u){n!==void 0?n(u):kt(u);return}r._applyTexData(a,c),e&&e(a,c)},i,n),a}createDataTexture(t){let e=new $e;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:ci,t.wrapT=e.wrapT!==void 0?e.wrapT:ci,t.magFilter=e.magFilter!==void 0?e.magFilter:le,t.minFilter=e.minFilter!==void 0?e.minFilter:le,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Bi),e.mipmapCount===1&&(t.minFilter=le),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Uu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=new Fe,a=new bs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},mn=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rr=class extends mn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$d=new Ht,Om=new C,Bm=new C,ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new An,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Om.setFromMatrixPosition(t.matrixWorld),e.position.copy(Om),Bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($d,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($d)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},iu=new C,nu=new He,wn=new C,Xi=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(iu,nu,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(iu,nu,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(iu,nu,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(iu,nu,wn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ls=new C,zm=new Q,Hm=new Q,Be=class extends Xi{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,zm,Hm),e.subVectors(Hm,zm)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hf=class extends ar{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=qs*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},nl=class extends mn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},df=class extends ar{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},sl=class extends mn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qn=class extends Xi{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ff=class extends ar{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends mn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},rl=class extends mn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},al=class extends mn{constructor(t,e,i=10,n=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ga=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new C)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*n),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*i),e.addScaledVector(a[4],1.092548*(i*n)),e.addScaledVector(a[5],1.092548*(n*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(i*r)),e.addScaledVector(a[8],.546274*(i*i-n*n)),e}getIrradianceAt(t,e){let i=t.x,n=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*n),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*i),e.addScaledVector(a[4],2*.429043*i*n),e.addScaledVector(a[5],2*.429043*n*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*i*r),e.addScaledVector(a[8],.429043*(i*i-n*n)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(t.coefficients[i],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let i=0;i<9;i++)this.coefficients[i].lerp(t.coefficients[i],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].fromArray(t,e+n*3);return this}toArray(t=[],e=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].toArray(t,e+n*3);return t}static getBasisAt(t,e){let i=t.x,n=t.y,r=t.z;e[0]=.282095,e[1]=.488603*n,e[2]=.488603*r,e[3]=.488603*i,e[4]=1.092548*i*n,e[5]=1.092548*n*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*i*r,e[8]=.546274*(i*i-n*n)}},ol=class extends mn{constructor(t=new ga,e=1){super(void 0,e),ui('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Vm={},ll=class s extends pi{constructor(t){super(t),this.textures={}}load(t,e,i,n){let r=this,a=new Qi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):kt(l),r.manager.itemError(t)}},i,n)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let i=Kt({ShadowMaterial:Xo,SpriteMaterial:$r,RawShaderMaterial:ua,ShaderMaterial:ae,PointsMaterial:jr,MeshPhysicalMaterial:ir,MeshStandardMaterial:ys,MeshPhongMaterial:Yo,MeshToonMaterial:Zo,MeshNormalMaterial:Jo,MeshLambertMaterial:$o,MeshDepthMaterial:Ms,MeshDistanceMaterial:ha,MeshBasicMaterial:$i,MeshMatcapMaterial:Ko,LineDashedMaterial:Qo,LineBasicMaterial:oi,Material:Ke},Vm)[t],n;return i===void 0?(ui(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),n=new Ke):n=new i,n}static registerMaterial(t,e){Vm[t]=e}},va=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},jn=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},cl=class extends ms{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},ul=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new Qi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){n?n(l):kt(l),r.manager.itemError(t)}},i,n)}parse(t){let e={},i={};function n(f,p){if(e[p]!==void 0)return e[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),_=Vr(g.type,m),y;return g.isInstancedInterleavedBuffer?y=new cl(_,g.stride,g.meshPerAttribute):y=new ms(_,g.stride),y.uuid=g.uuid,g.usage!==void 0&&y.setUsage(g.usage),e[p]=y,y}function r(f,p){if(i[p]!==void 0)return i[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return i[p]=m,m}let a=t.isInstancedBufferGeometry?new jn:new Ft;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let f=Vr(o.type,o.array);a.setIndex(new Ot(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],v;if(p.isInterleavedBufferAttribute){let g=n(t.data,p.data);v=new Yn(g,p.itemSize,p.offset,p.normalized)}else{let g=Vr(p.type,p.array);p.isInstancedBufferAttribute?v=new fi(g,p.itemSize,p.normalized,p.meshPerAttribute):v=new Ot(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],v=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],y;if(_.isInterleavedBufferAttribute){let M=n(t.data,_.data);y=new Yn(M,_.itemSize,_.offset,_.normalized)}else{let M=Vr(_.type,_.array);y=new Ot(M,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),_.usage!==void 0&&y.setUsage(_.usage),_.gpuType!==void 0&&(y.gpuType=_.gpuType),v.push(y)}a.morphAttributes[f]=v}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let v=d[f],g=v.count===null?1/0:v.count;a.addGroup(v.start,g,v.materialIndex)}let h=t.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new Je().fromJSON(h)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Kd={},Fu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=this.path===""?va.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Qi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){n!==void 0&&n(d),kt("ObjectLoader: Can't parse "+t+".",d.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+t)),kt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},i,n)}async loadAsync(t,e){let i=this,n=this.path===""?va.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;let r=new Qi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await i.parseAsync(o)}parse(t,e){let i=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,n),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,i),u=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),e!==void 0){let d=!1;for(let h in a)if(a[h].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),n=this.parseGeometries(t.geometries,i),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,n,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Kd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let i=0,n=t.length;i<n;i++){let r=new _s().fromJSON(t[i]);e[r.uuid]=r}return e}parseSkeletons(t,e){let i={},n={};if(e.traverse(function(r){r.isBone&&(n[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Mo().fromJSON(t[r],n);i[o.uuid]=o}return i}parseGeometries(t,e){let i={};if(t!==void 0){let n=new ul;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=n.parse(l);break;default:l.type in Lm?o=Lm[l.type].fromJSON(l,e):l.type in Kd?o=Kd[l.type].fromJSON(l,e):At(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),i[l.uuid]=o}}return i}parseMaterials(t,e){let i={},n={};if(t!==void 0){let r=new ll;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];i[l.uuid]===void 0&&(i[l.uuid]=r.parse(l)),n[l.uuid]=i[l.uuid]}}return n}parseAnimations(t){let e={};if(t!==void 0)for(let i=0;i<t.length;i++){let n=t[i],r=Ss.parse(n);e[r.uuid]=r}return e}parseImages(t,e){let i=this,n={},r;function a(l){return l=i.manager.resolveURL(l),i.manager.itemStart(l),r.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:i.resourcePath+c;return a(u)}else return l.data?{data:Vr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new ma(e);r=new bs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=t.length;c<u;c++){let d=t[c],h=d.url;if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new $e(m.data,m.width,m.height)))}n[d.uuid]=new Gi(f)}else{let f=o(d.url);n[d.uuid]=new Gi(f)}}}return n}async parseImagesAsync(t){let e=this,i={},n;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await n.loadAsync(l)}else return a.data?{data:Vr(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){n=new bs(this.manager),n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new $e(p.data,p.width,p.height)))}i[l.uuid]=new Gi(u)}else{let u=await r(l.url);i[l.uuid]=new Gi(u)}}}return i}parseTextures(t,e){function i(r,a){return typeof r=="number"?r:(At("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let n={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&At('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&At("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,u;Array.isArray(c)?(u=new gs,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new $e:u=new Fe,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=i(o.mapping,zx)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=i(o.wrap[0],Gm),u.wrapT=i(o.wrap[1],Gm)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=i(o.minFilter,km)),o.magFilter!==void 0&&(u.magFilter=i(o.magFilter,km)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),n[o.uuid]=u}return n}parseObject(t,e,i,n,r){let a;function o(h){return e[h]===void 0&&At("ObjectLoader: Undefined geometry",h),e[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let f=[];for(let p=0,v=h.length;p<v;p++){let g=h[p];i[g]===void 0&&At("ObjectLoader: Undefined material",g),f.push(i[g])}return f}return i[h]===void 0&&At("ObjectLoader: Undefined material",h),i[h]}}function c(h){return n[h]===void 0&&At("ObjectLoader: Undefined texture",h),n[h]}let u,d;switch(t.type){case"Scene":a=new Si,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new ht(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new vo(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new go(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Be(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Qn(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new rl(t.color,t.intensity);break;case"DirectionalLight":a=new or(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new sl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new al(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new nl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new rr(t.color,t.groundColor,t.intensity);break;case"LightProbe":let h=new ga().fromArray(t.sh);a=new ol(h,t.intensity);break;case"SkinnedMesh":u=o(t.geometry),d=l(t.material),a=new yo(u,d),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":u=o(t.geometry),d=l(t.material),a=new Yt(u,d);break;case"InstancedMesh":u=o(t.geometry),d=l(t.material);let f=t.count,p=t.instanceMatrix,v=t.instanceColor;a=new So(u,d,f),a.instanceMatrix=new fi(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new fi(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":u=o(t.geometry),d=l(t.material),a=new bo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),a.geometry=u,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new ti().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new Je().fromJSON(g.boundingSphere)),Me(Kt({},g),{boundingBox:m,boundingSphere:_})}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=t.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Je().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new ti().fromJSON(t.boundingBox));break;case"LOD":a=new _o;break;case"Line":a=new fn(o(t.geometry),l(t.material));break;case"LineLoop":a=new Eo(o(t.geometry),l(t.material));break;case"LineSegments":a=new Ri(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Ks(o(t.geometry),l(t.material));break;case"Sprite":a=new xo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new hi;break;case"Bone":a=new Kr;break;default:a=new Ce}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new C().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let h=t.children;for(let f=0;f<h.length;f++)a.add(this.parseObject(h[f],e,i,n,r))}if(t.animations!==void 0){let h=t.animations;for(let f=0;f<h.length;f++){let p=h[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let h=t.levels;for(let f=0;f<h.length;f++){let p=h[f],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let n=e[i.skeleton];n===void 0?At("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(n,i.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let i=e.target,n=t.getObjectByProperty("uuid",i);n!==void 0?e.target=n:e.target=new Ce}})}},zx={UVMapping:xl,CubeReflectionMapping:ji,CubeRefractionMapping:Ln,EquirectangularReflectionMapping:hr,EquirectangularRefractionMapping:dr},Gm={RepeatWrapping:Ji,ClampToEdgeWrapping:ci,MirroredRepeatWrapping:qn},km={NearestFilter:Pe,NearestMipmapNearestFilter:Sa,NearestMipmapLinearFilter:_l,LinearFilter:le,LinearMipmapNearestFilter:Rh,LinearMipmapLinearFilter:Bi},Qd=new WeakMap,Ou=class extends pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&At("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&At("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=hn.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Qd.has(a)===!0?(n&&n(Qd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return hn.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){n&&n(c),Qd.set(l,c),hn.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});hn.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},su,xa=class{static getContext(){return su===void 0&&(su=new(window.AudioContext||window.webkitAudioContext)),su}static setContext(t){su=t}},Bu=class extends pi{constructor(t){super(t)}load(t,e,i,n){let r=this,a=new Qi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),u=xa.getContext(),d=t+"#decode";r.manager.itemStart(d),u.decodeAudioData(c,function(h){e(h),r.manager.itemEnd(d)}).catch(function(h){o(h),r.manager.itemEnd(d)})}catch(c){o(c)}},i,n);function o(l){n?n(l):kt(l),r.manager.itemError(t)}}},Wm=new Ht,qm=new Ht,Os=new Ht,zu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Be,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Be,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Os.copy(t.projectionMatrix);let n=e.eyeSep/2,r=n*e.near/e.focus,a=e.near*Math.tan(ks*e.fov*.5)/e.zoom,o,l;qm.elements[12]=-n,Wm.elements[12]=n,o=-a*e.aspect+r,l=a*e.aspect+r,Os.elements[0]=2*e.near/(l-o),Os.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Os),o=-a*e.aspect-r,l=a*e.aspect-r,Os.elements[0]=2*e.near/(l-o),Os.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Os)}this.cameraL.matrix.copy(t.matrixWorld).multiply(qm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(Wm),this.cameraR.matrixWorldNeedsUpdate=!0}},Or=-90,Br=1,lr=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Be(Or,Br,t,e);n.layers=this.layers,this.add(n);let r=new Be(Or,Br,t,e);r.layers=this.layers,this.add(r);let a=new Be(Or,Br,t,e);a.layers=this.layers,this.add(a);let o=new Be(Or,Br,t,e);o.layers=this.layers,this.add(o);let l=new Be(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new Be(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Hx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Hx(){this._document.hidden===!1&&this.reset()}var Bs=new C,jd=new He,Vx=new C,zs=new C,Hs=new C,Hu=class extends Ce{constructor(){super(),this.type="AudioListener",this.context=xa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Bs,jd,Vx),zs.set(0,0,-1).applyQuaternion(jd),Hs.set(0,1,0).applyQuaternion(jd),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Bs.x,i),e.positionY.linearRampToValueAtTime(Bs.y,i),e.positionZ.linearRampToValueAtTime(Bs.z,i),e.forwardX.linearRampToValueAtTime(zs.x,i),e.forwardY.linearRampToValueAtTime(zs.y,i),e.forwardZ.linearRampToValueAtTime(zs.z,i),e.upX.linearRampToValueAtTime(Hs.x,i),e.upY.linearRampToValueAtTime(Hs.y,i),e.upZ.linearRampToValueAtTime(Hs.z,i)}else e.setPosition(Bs.x,Bs.y,Bs.z),e.setOrientation(zs.x,zs.y,zs.z,Hs.x,Hs.y,Hs.z)}},fl=class extends Ce{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){At("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){At("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){At("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){At("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){At("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(At("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){At("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(At("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Vs=new C,Xm=new He,Gx=new C,Gs=new C,Vu=class extends fl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,i){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=i,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Vs,Xm,Gx),Gs.set(0,0,1).applyQuaternion(Xm);let e=this.panner;if(e.positionX){let i=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Vs.x,i),e.positionY.linearRampToValueAtTime(Vs.y,i),e.positionZ.linearRampToValueAtTime(Vs.z,i),e.orientationX.linearRampToValueAtTime(Gs.x,i),e.orientationY.linearRampToValueAtTime(Gs.y,i),e.orientationZ.linearRampToValueAtTime(Gs.z,i)}else e.setPosition(Vs.x,Vs.y,Vs.z),e.setOrientation(Gs.x,Gs.y,Gs.z)}},Gu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let i=0;i<e.length;i++)t+=e[i];return t/e.length}},pl=class{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,r,a;switch(e){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let i=this.buffer,n=this.valueSize,r=t*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,i=this.buffer,n=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){let t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let r=i,a=n;r!==a;++r)e[r]=e[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,n){He.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,r){let a=this._workIndex*r;He.multiplyQuaternionsFlat(t,a,t,e,t,i),He.slerpFlat(t,e,t,e,t,a,n)}_lerp(t,e,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[i+o]*n}}_lerpAdditive(t,e,i,n,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[i+a]*n}}},op="\\[\\]\\.:\\/",kx=new RegExp("["+op+"]","g"),lp="[^"+op+"]",Wx="[^"+op.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",lp),Xx=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lp),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lp),Jx=new RegExp("^"+qx+Xx+Yx+Zx+"$"),$x=["material","materials","bones","map"],ru=["__proto__","constructor","prototype"],pf=class{constructor(t,e,i){let n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(t){let e=Jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);$x.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){At("PropertyBinding: No target node found for track: "+this.path+".");return}if(ru.includes(i)||ru.includes(e.objectIndex)||ru.includes(n)||ru.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=pf;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ku=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=tn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let i=0,n=arguments.length;i!==n;++i)t[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,i=this._paths,n=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let u=0,d=arguments.length;u!==d;++u){let h=arguments[u],f=h.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(h);for(let v=0,g=a;v!==g;++v)r[v].push(new Re(h,i[v],n[v]))}else if(p<c){o=t[p];let v=--c,g=t[v];e[g.uuid]=p,t[p]=g,e[f]=v,t[v]=h;for(let m=0,_=a;m!==_;++m){let y=r[m],M=y[v],b=y[p];y[p]=M,b===void 0&&(b=new Re(h,i[m],n[m])),y[v]=b}}else t[p]!==o&&kt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=e[c];if(u!==void 0&&u>=r){let d=r++,h=t[d];e[h.uuid]=u,t[u]=h,e[c]=d,t[d]=l;for(let f=0,p=n;f!==p;++f){let v=i[f],g=v[d],m=v[u];v[u]=g,v[d]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,d=e[u];if(d!==void 0)if(delete e[u],d<r){let h=--r,f=t[h],p=--a,v=t[p];d!==h&&(e[f.uuid]=d),t[d]=f,h!==p&&(e[v.uuid]=h),t[h]=v,t.pop();for(let g=0,m=n;g!==m;++g){let _=i[g],y=_[h],M=_[p];_[d]=y,_[h]=M,_.pop()}}else{let h=--a,f=t[h];d!==h&&(e[f.uuid]=d),t[d]=f,t.pop();for(let p=0,v=n;p!==v;++p){let g=i[p];g[d]=g[h],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let i=this._bindingsIndicesByPath,n=i[t],r=this._bindings;if(n!==void 0)return r[n];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,d=new Array(c);n=r.length,i[t]=n,a.push(t),o.push(e),r.push(d);for(let h=u,f=l.length;h!==f;++h){let p=l[h];d[h]=new Re(p,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,i=e[t];if(i!==void 0){let n=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=n[o];e[c]=i,a[i]=l,a.pop(),r[i]=r[o],r.pop(),n[i]=n[o],n.pop()}}},ml=class{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:us,endingEnd:us};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){let n=this._clip.duration,r=t._clip.duration,a=r/n,o=n/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Nh:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case ec:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,i=this.loop,n=this.time+t,r=this._loopCount,a=i===Hf;if(t===0)return r===-1?n:a&&(r&1)===1?e-n:n;if(i===Bf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=e||n<0){let o=Math.floor(n/e);n-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return e-n}return n}_setEndings(t,e,i){let n=this._interpolantSettings,r=n.endingStart,a=n.endingEnd;if(i?(n.endingStart=hs,n.endingEnd=hs):(t?n.endingStart=this.zeroSlopeAtStart?hs:us:n.endingStart=qr,e?n.endingEnd=this.zeroSlopeAtEnd?hs:us:n.endingEnd=qr),n.endingStart!==r||n.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}},Kx=new Float32Array(1),Wu=class extends Ui{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let i=t._localRoot||this._root,n=t._clip.tracks,r=n.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let d=0;d!==r;++d){let h=n[d],f=h.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=e&&e._propertyBindings[d].binding.parsedPath;p=new pl(Re.create(i,f,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,i)}let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){let n=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),a.actionByRoot.set(i,t)}_removeInactiveAction(t){let e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let d=o.actionByRoot,h=(t._localRoot||this._root).uuid;d.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){let r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){let e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n.get(e);a===void 0&&(a=new Map,n.set(e,a)),a.set(i,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,i=t.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a.get(n),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(n)}_lendBinding(t){let e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){let e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,r=e[n];t._cacheIndex=n,e[n]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,i=t[e];return i===void 0&&(i=new da(new Float32Array(2),new Float32Array(2),1,Kx),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){let e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,r=e[n];t.__cacheIndex=n,e[n]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){let n=e||this._root,r=n.uuid,a=typeof t=="string"?Ss.findByName(n,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=ec),l!==void 0){let d=l.actionByRoot.get(r);if(d!==void 0&&d.blendMode===i)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new ml(this,a,e,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){let i=e||this._root,n=i.uuid,r=typeof t=="string"?Ss.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(n)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let e=this._actions,i=this._nActiveActions,n=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,i=t.uuid,n=this._actionsByClip,r=n.get(i);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(c)}n.delete(i)}}uncacheRoot(t){let e=t.uuid,i=this._actionsByClip;for(let a of i.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let n=this._bindingsByRootAndName,r=n.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},qu=class extends Jr{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isRenderTarget3D=!0,this.depth=i;for(let r=0;r<this.textures.length;r++){let a=new Xn(null,t,e,i);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(n)}},Xu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Qx=0,Yu=class extends Ui{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.usage=ic,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let i=0,n=e.length;i<n;i++){let r=e[i];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Zu=class{constructor(t,e,i,n,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=i,this.elementSize=n,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Ym=new Ht,Ju=class{constructor(t,e,i=0,n=1/0){this.ray=new Zn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ym.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(t,e=!0,i=[]){return mf(t,this,i,e),i.sort(Zm),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)mf(t[n],this,i,e);return i.sort(Zm),i}};function Zm(s,t){return s.distance-t.distance}function mf(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)mf(r[a],t,e,!0)}}var $u=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,At("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Ku=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Qu=class{constructor(t=1,e=0,i=0){this.radius=t,this.theta=e,this.y=i}set(t,e,i){return this.radius=t,this.theta=e,this.y=i,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+i*i),this.theta=Math.atan2(t,i),this.y=e,this}clone(){return new this.constructor().copy(this)}},fp=class fp{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};fp.prototype.isMatrix2=!0;var ju=fp,Jm=new Q,gl=class{constructor(t=new Q(1/0,1/0),e=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jm.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jm).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$m=new C,au=new C,zr=new C,Hr=new C,tf=new C,jx=new C,t_=new C,th=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$m.subVectors(t,this.start),au.subVectors(this.end,this.start);let i=au.dot(au);if(i===0)return 0;let r=au.dot($m)/i;return e&&(r=ie(r,0,1)),r}closestPointToPoint(t,e,i){let n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(t,e=jx,i=t_){let n=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,u=t.end;zr.subVectors(c,o),Hr.subVectors(u,l),tf.subVectors(o,l);let d=zr.dot(zr),h=Hr.dot(Hr),f=Hr.dot(tf);if(d<=n&&h<=n)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(d<=n)r=0,a=f/h,a=ie(a,0,1);else{let p=zr.dot(tf);if(h<=n)a=0,r=ie(-p/d,0,1);else{let v=zr.dot(Hr),g=d*h-v*v;g!==0?r=ie((v*f-p*h)/g,0,1):r=0,a=(v*r+f)/h,a<0?(a=0,r=ie(-p/d,0,1)):a>1&&(a=1,r=ie((v-p)/d,0,1))}}return e.copy(o).addScaledVector(zr,r),i.copy(l).addScaledVector(Hr,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Km=new C,eh=class extends Ce{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let i=new Ft,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;n.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}i.setAttribute("position",new Pt(n,3));let r=new oi({fog:!1,toneMapped:!1});this.cone=new Ri(i,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Km.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Km),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},cs=new C,ou=new Ht,ef=new Ht,ih=class extends Ri{constructor(t){let e=og(t),i=new Ft,n=[],r=[];for(let c=0;c<e.length;c++){let u=e[c];u.parent&&u.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new Pt(n,3)),i.setAttribute("color",new Pt(r,3));let a=new oi({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new ht(255),l=new ht(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,i=this.geometry,n=i.getAttribute("position");ef.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(ou.multiplyMatrices(ef,o.matrixWorld),cs.setFromMatrixPosition(ou),n.setXYZ(a,cs.x,cs.y,cs.z),ou.multiplyMatrices(ef,o.parent.matrixWorld),cs.setFromMatrixPosition(ou),n.setXYZ(a+1,cs.x,cs.y,cs.z),a+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let n=this.geometry.getAttribute("color");for(let r=0;r<n.count;r+=2)n.setXYZ(r,t.r,t.g,t.b),n.setXYZ(r+1,e.r,e.g,e.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function og(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...og(s.children[e]));return t}var nh=class extends Yt{constructor(t,e,i){let n=new Rn(e,4,2),r=new $i({wireframe:!0,fog:!1,toneMapped:!1});super(n,r),this.light=t,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},e_=new C,Qm=new ht,jm=new ht,sh=class extends Ce{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let n=new ca(e);n.rotateY(Math.PI*.5),this.material=new $i({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=n.getAttribute("position"),a=new Float32Array(r.count*3);n.setAttribute("color",new Ot(a,3)),this.add(new Yt(n,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Qm.copy(this.light.color),jm.copy(this.light.groundColor);for(let i=0,n=e.count;i<n;i++){let r=i<n/2?Qm:jm;e.setXYZ(i,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(e_.setFromMatrixPosition(this.light.matrixWorld).negate())}},rh=class extends Ri{constructor(t=10,e=10,i=4473924,n=8947848){i=new ht(i),n=new ht(n);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let h=0,f=0,p=-o;h<=e;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=h===r?i:n;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let u=new Ft;u.setAttribute("position",new Pt(l,3)),u.setAttribute("color",new Pt(c,3));let d=new oi({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ah=class extends Ri{constructor(t=10,e=16,i=8,n=64,r=4473924,a=8947848){r=new ht(r),a=new ht(a);let o=[],l=[];if(e>1)for(let d=0;d<e;d++){let h=d/e*(Math.PI*2),f=Math.sin(h)*t,p=Math.cos(h)*t;o.push(0,0,0),o.push(f,0,p);let v=d&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let d=0;d<i;d++){let h=d&1?r:a,f=t-t/i*d;for(let p=0;p<n;p++){let v=p/n*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f;o.push(g,0,m),l.push(h.r,h.g,h.b),v=(p+1)/n*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f,o.push(g,0,m),l.push(h.r,h.g,h.b)}}let c=new Ft;c.setAttribute("position",new Pt(o,3)),c.setAttribute("color",new Pt(l,3));let u=new oi({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},t0=new C,lu=new C,e0=new C,oh=class extends Ce{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",e===void 0&&(e=1);let n=new Ft;n.setAttribute("position",new Pt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new oi({fog:!1,toneMapped:!1});this.lightPlane=new fn(n,r),this.add(this.lightPlane),n=new Ft,n.setAttribute("position",new Pt([0,0,0,0,0,1],3)),this.targetLine=new fn(n,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),t0.setFromMatrixPosition(this.light.matrixWorld),lu.setFromMatrixPosition(this.light.target.matrixWorld),e0.subVectors(lu,t0),this.lightPlane.lookAt(lu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(lu),this.targetLine.scale.z=e0.length()}},cu=new C,Ge=new Xi,lh=class extends Ri{constructor(t){let e=new Ft,i=new oi({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){n.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(n.length/3-1)}e.setAttribute("position",new Pt(n,3)),e.setAttribute("color",new Pt(r,3)),super(e,i),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ht(16755200),u=new ht(16711680),d=new ht(43775),h=new ht(16777215),f=new ht(3355443);this.setColors(c,u,d,h,f)}setColors(t,e,i,n,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,i.r,i.g,i.b),o.setXYZ(33,i.r,i.g,i.b),o.setXYZ(34,i.r,i.g,i.b),o.setXYZ(35,i.r,i.g,i.b),o.setXYZ(36,i.r,i.g,i.b),o.setXYZ(37,i.r,i.g,i.b),o.setXYZ(38,n.r,n.g,n.b),o.setXYZ(39,n.r,n.g,n.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,i=1,n=1,r,a;if(Ge.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Ni)r=-1,a=1;else if(this.camera.coordinateSystem===ds)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xe("c",e,t,Ge,0,0,r),Xe("t",e,t,Ge,0,0,a),Xe("n1",e,t,Ge,-i,-n,r),Xe("n2",e,t,Ge,i,-n,r),Xe("n3",e,t,Ge,-i,n,r),Xe("n4",e,t,Ge,i,n,r),Xe("f1",e,t,Ge,-i,-n,a),Xe("f2",e,t,Ge,i,-n,a),Xe("f3",e,t,Ge,-i,n,a),Xe("f4",e,t,Ge,i,n,a),Xe("u1",e,t,Ge,i*.7,n*1.1,r),Xe("u2",e,t,Ge,-i*.7,n*1.1,r),Xe("u3",e,t,Ge,0,n*2,r),Xe("cf1",e,t,Ge,-i,0,a),Xe("cf2",e,t,Ge,i,0,a),Xe("cf3",e,t,Ge,0,-n,a),Xe("cf4",e,t,Ge,0,n,a),Xe("cn1",e,t,Ge,-i,0,r),Xe("cn2",e,t,Ge,i,0,r),Xe("cn3",e,t,Ge,0,-n,r),Xe("cn4",e,t,Ge,0,n,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Xe(s,t,e,i,n,r,a){cu.set(n,r,a).unproject(i);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],cu.x,cu.y,cu.z)}}var uu=new ti,ch=class extends Ri{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(24),r=new Ft;r.setIndex(new Ot(i,1)),r.setAttribute("position",new Ot(n,3)),super(r,new oi({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&uu.setFromObject(this.object),uu.isEmpty())return;let t=uu.min,e=uu.max,i=this.geometry.attributes.position,n=i.array;n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=t.x,n[4]=e.y,n[5]=e.z,n[6]=t.x,n[7]=t.y,n[8]=e.z,n[9]=e.x,n[10]=t.y,n[11]=e.z,n[12]=e.x,n[13]=e.y,n[14]=t.z,n[15]=t.x,n[16]=e.y,n[17]=t.z,n[18]=t.x,n[19]=t.y,n[20]=t.z,n[21]=e.x,n[22]=t.y,n[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},uh=class extends Ri{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ft;r.setIndex(new Ot(i,1)),r.setAttribute("position",new Pt(n,3)),super(r,new oi({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},hh=class extends fn{constructor(t,e=1,i=16776960){let n=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ft;a.setAttribute("position",new Pt(r,3)),a.computeBoundingSphere(),super(a,new oi({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ft;l.setAttribute("position",new Pt(o,3)),l.computeBoundingSphere(),this.add(new Yt(l,new $i({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},i0=new C,hu,nf,dh=class extends Ce{constructor(t=new C(0,0,1),e=new C(0,0,0),i=1,n=16776960,r=i*.2,a=r*.2){super(),this.type="ArrowHelper",hu===void 0&&(hu=new Ft,hu.setAttribute("position",new Pt([0,0,0,0,1,0],3)),nf=new vs(.5,1,5,1),nf.translate(0,-.5,0)),this.position.copy(e),this.line=new fn(hu,new oi({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Yt(nf,new $i({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{i0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(i0,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},fh=class extends Ri{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],n=new Ft;n.setAttribute("position",new Pt(e,3)),n.setAttribute("color",new Pt(i,3));let r=new oi({vertexColors:!0,toneMapped:!1});super(n,r),this.type="AxesHelper"}setColors(t,e,i){let n=new ht,r=this.geometry.attributes.color.array;return n.set(t),n.toArray(r,0),n.toArray(r,3),n.set(e),n.toArray(r,6),n.toArray(r,9),n.set(i),n.toArray(r,12),n.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ph=class{constructor(){this.type="ShapePath",this.color=new ht,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new xs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,n){return this.currentPath.quadraticCurveTo(t,e,i,n),this}bezierCurveTo(t,e,i,n,r,a){return this.currentPath.bezierCurveTo(t,e,i,n,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],v=c[f];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function e(l,c){let u=c.getCenter(new Q);if(t(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let v=l[p],g=l[(p+1)%f];if(v.y>d!=g.y>d){let m=v.x+(d-v.y)*(g.x-v.x)/(g.y-v.y);h.push(m)}}return h.length>1&&(h.sort((p,v)=>p-v),u.x=(h[0]+h[1])/2),u}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(At('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let n=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Zi.area(c);if(u===0)continue;let d=new gl;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}n(c.winding)===n(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new _s;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new xs;u.curves=l.subPath.curves,c.holes.push(u)}return a}},mh=class extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},kn=i_();function i_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function n_(s){Math.abs(s)>65504&&At("DataUtils.toHalfFloat(): Value out of range."),s=ie(s,-65504,65504),kn.floatView[0]=s;let t=kn.uint32View[0],e=t>>23&511;return kn.baseTable[e]+((t&8388607)>>kn.shiftTable[e])}function s_(s){let t=s>>10;return kn.uint32View[0]=kn.mantissaTable[kn.offsetTable[t]+(s&1023)]+kn.exponentTable[t],kn.floatView[0]}var Es=class{static toHalfFloat(t){return n_(t)}static fromHalfFloat(t){return s_(t)}};function r_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function a_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function o_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Vh(s,t,e,i){let n=l_(i);switch(e){case Dh:return s*t;case pr:return s*t/n.components*n.byteLength;case Ea:return s*t/n.components*n.byteLength;case xn:return s*t*2/n.components*n.byteLength;case bl:return s*t*2/n.components*n.byteLength;case ba:return s*t*3/n.components*n.byteLength;case di:return s*t*4/n.components*n.byteLength;case El:return s*t*4/n.components*n.byteLength;case Ta:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wl:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case Tl:case Al:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Pl:case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ca:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case $l:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pa:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l_(s){switch(s){case mi:case Ch:return{byteLength:1,components:1};case fr:case Ph:case We:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ii:case yl:case ei:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var gh=class{static contain(t,e){return r_(t,e)}static cover(t,e){return a_(t,e)}static fill(t){return o_(t)}static getByteLength(t,e,i,n){return Vh(t,e,i,n)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?At("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cg(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function c_(s){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(n);let f=0;for(let p=1;p<h.length;p++){let v=h[f],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D_=`#define PI 3.141592653589793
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
} // validated`,N_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,K_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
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
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
}`,ly=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dM=`uniform float backgroundBlurriness;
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`#include <common>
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
}`,gM=`#if DEPTH_PACKING == 3200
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
}`,vM=`#define DISTANCE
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
}`,xM=`#define DISTANCE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,SM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,EM=`uniform vec3 diffuse;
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
}`,TM=`#define LAMBERT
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
}`,wM=`#define LAMBERT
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
}`,AM=`#define MATCAP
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
}`,RM=`#define MATCAP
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
}`,CM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,IM=`#define PHONG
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
}`,LM=`#define PHONG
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
}`,DM=`#define STANDARD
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
}`,NM=`#define STANDARD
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
}`,UM=`#define TOON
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
}`,FM=`#define TOON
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
}`,OM=`uniform float size;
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
}`,BM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,HM=`uniform vec3 color;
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
}`,VM=`uniform float rotation;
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
}`,GM=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:u_,alphahash_pars_fragment:h_,alphamap_fragment:d_,alphamap_pars_fragment:f_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:v_,batching_pars_vertex:x_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:b_,bumpmap_pars_fragment:E_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:P_,color_pars_vertex:I_,color_vertex:L_,common:D_,defaultnormal_vertex:N_,displacementmap_pars_vertex:U_,displacementmap_vertex:F_,emissivemap_fragment:O_,emissivemap_pars_fragment:B_,colorspace_fragment:z_,colorspace_pars_fragment:H_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:k_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:ey,envmap_vertex:q_,fog_vertex:X_,fog_pars_vertex:Y_,fog_fragment:Z_,fog_pars_fragment:J_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:K_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:j_,lights_pars_begin:ty,lights_toon_fragment:iy,lights_toon_pars_fragment:ny,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:oy,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:uy,lightprobes_pars_fragment:hy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:vy,map_particle_fragment:xy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:by,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ty,morphtarget_vertex:wy,normal_fragment_begin:Ay,normal_fragment_maps:Ry,normal_pars_fragment:Cy,normal_pars_vertex:Py,normal_vertex:Iy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Fy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:zy,project_vertex:Hy,dithering_fragment:Vy,dithering_pars_fragment:Gy,roughnessmap_fragment:ky,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Xy,shadowmap_vertex:Yy,shadowmask_pars_fragment:Zy,skinbase_vertex:Jy,skinning_pars_vertex:$y,skinning_vertex:Ky,skinnormal_vertex:Qy,specularmap_fragment:jy,specularmap_pars_fragment:tM,tonemapping_fragment:eM,tonemapping_pars_fragment:iM,transmission_fragment:nM,transmission_pars_fragment:sM,uv_pars_fragment:rM,uv_pars_vertex:aM,uv_vertex:oM,worldpos_vertex:lM,background_vert:cM,background_frag:uM,backgroundCube_vert:hM,backgroundCube_frag:dM,cube_vert:fM,cube_frag:pM,depth_vert:mM,depth_frag:gM,distance_vert:vM,distance_frag:xM,equirect_vert:_M,equirect_frag:yM,linedashed_vert:MM,linedashed_frag:SM,meshbasic_vert:bM,meshbasic_frag:EM,meshlambert_vert:TM,meshlambert_frag:wM,meshmatcap_vert:AM,meshmatcap_frag:RM,meshnormal_vert:CM,meshnormal_frag:PM,meshphong_vert:IM,meshphong_frag:LM,meshphysical_vert:DM,meshphysical_frag:NM,meshtoon_vert:UM,meshtoon_frag:FM,points_vert:OM,points_frag:BM,shadow_vert:zM,shadow_frag:HM,sprite_vert:VM,sprite_frag:GM},La=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Wi(5,5,5),r=new ae({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:ws});r.uniforms.tEquirect.value=e;let a=new Yt(n,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=le),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Wh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Yt(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ji||t.mapping===Ln?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(s,t,e){return new La(s,{minFilter:Bi,generateMipmaps:t,type:We,colorSpace:ki,depthBuffer:e})}function Da(s,t,e){return new ae({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:li,blending:ws,depthTest:!1,depthWrite:!1})}function lg(s){return Da(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cg(s){return Da(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kM=256,ug=256,WM=512,gp=class{constructor(t){this._cubeMapGenerator=new Wh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(nc(6/r),16),kM),o=Math.min(2*a,ug),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qh(a,!1,!1),i.texture.minFilter=le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===ji||t.mapping===Ln?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(n),ug),WM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qM(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},_n={basic:{uniforms:Ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ei([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ei([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ht(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ei([It.points,It.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ei([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ei([It.common,It.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ei([It.sprite,It.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Ei([It.common,It.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Ei([It.lights,It.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};_n.physical={uniforms:Ei([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Gh={r:0,b:0,g:0},XM=new Ht,Pg=new oe;Pg.set(-1,0,0,0,1,0,0,0,1);function YM(s,t,e,i,n,r){let a=new ht(0),o=n===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ji||x===Ln||x===hr||x===dr)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(b):S=t.get(S)}return S}function g(b){let S=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let T=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new gp(s)),x.renderTarget=p.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(b){let S=!1,x=v(b);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(b,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Yt(new Wi(1,1,1),new ae({name:"BackgroundCubeMaterial",uniforms:mr(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pg),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ae,(u!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Yt(new bi(2,2),new ae({name:"BackgroundMaterial",uniforms:mr(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,S){b.getRGB(Gh,sp(s)),e.buffers.color.setClear(Gh.r,Gh.g,Gh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(a,o)},render:m,addToRenderList:_,dispose:M}}function ZM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(U,O,N,z,W){let Z=!1,G=d(U,z,N,O);r!==G&&(r=G,c(r.object)),Z=f(U,z,N,W),Z&&p(U,z,N,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(U,O,N,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function d(U,O,N,z){let W=z.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let G=U.isInstancedMesh===!0?U.id:0,$=Z[G];$===void 0&&($={},Z[G]=$);let Y=$[N.id];Y===void 0&&(Y={},$[N.id]=Y);let tt=Y[W];return tt===void 0&&(tt=h(l()),Y[W]=tt),tt}function h(U){let O=[],N=[],z=[];for(let W=0;W<e;W++)O[W]=0,N[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:z,object:U,attributes:{},index:null}}function f(U,O,N,z){let W=r.attributes,Z=O.attributes,G=0,$=N.getAttributes();for(let Y in $)if($[Y].location>=0){let ct=W[Y],bt=Z[Y];if(bt===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),ct===void 0||ct.attribute!==bt||bt&&ct.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(U,O,N,z){let W={},Z=O.attributes,G=0,$=N.getAttributes();for(let Y in $)if($[Y].location>=0){let ct=Z[Y];ct===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ct=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ct=U.instanceColor));let bt={};bt.attribute=ct,ct&&ct.data&&(bt.data=ct.data),W[Y]=bt,G++}r.attributes=W,r.attributesNum=G,r.index=z}function v(){let U=r.newAttributes;for(let O=0,N=U.length;O<N;O++)U[O]=0}function g(U){m(U,0)}function m(U,O){let N=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;N[U]=1,z[U]===0&&(s.enableVertexAttribArray(U),z[U]=1),W[U]!==O&&(s.vertexAttribDivisor(U,O),W[U]=O)}function _(){let U=r.newAttributes,O=r.enabledAttributes;for(let N=0,z=O.length;N<z;N++)O[N]!==U[N]&&(s.disableVertexAttribArray(N),O[N]=0)}function y(U,O,N,z,W,Z,G){G===!0?s.vertexAttribIPointer(U,O,N,W,Z):s.vertexAttribPointer(U,O,N,z,W,Z)}function M(U,O,N,z){v();let W=z.attributes,Z=N.getAttributes(),G=O.defaultAttributeValues;for(let $ in Z){let Y=Z[$];if(Y.location>=0){let tt=W[$];if(tt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let ct=tt.normalized,bt=tt.itemSize,X=t.get(tt);if(X===void 0)continue;let R=X.buffer,rt=X.type,Rt=X.bytesPerElement,Vt=rt===s.INT||rt===s.UNSIGNED_INT||tt.gpuType===yl;if(tt.isInterleavedBufferAttribute){let lt=tt.data,Wt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Se=tt.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let qt=0;qt<Y.locationSize;qt++)m(Y.location+qt,lt.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let qt=0;qt<Y.locationSize;qt++)g(Y.location+qt);s.bindBuffer(s.ARRAY_BUFFER,R);for(let qt=0;qt<Y.locationSize;qt++)y(Y.location+qt,bt/Y.locationSize,rt,ct,Wt*Rt,(Se+bt/Y.locationSize*qt)*Rt,Vt)}else{if(tt.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<Y.locationSize;lt++)g(Y.location+lt);s.bindBuffer(s.ARRAY_BUFFER,R);for(let lt=0;lt<Y.locationSize;lt++)y(Y.location+lt,bt/Y.locationSize,rt,ct,bt*Rt,bt/Y.locationSize*lt*Rt,Vt)}}else if(G!==void 0){let ct=G[$];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(Y.location,ct);break;case 3:s.vertexAttrib3fv(Y.location,ct);break;case 4:s.vertexAttrib4fv(Y.location,ct);break;default:s.vertexAttrib1fv(Y.location,ct)}}}}_()}function b(){I();for(let U in i){let O=i[U];for(let N in O){let z=O[N];for(let W in z){let Z=z[W];for(let G in Z)u(Z[G].object),delete Z[G];delete z[W]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let N in O){let z=O[N];for(let W in z){let Z=z[W];for(let G in Z)u(Z[G].object),delete Z[G];delete z[W]}}delete i[U.id]}function x(U){for(let O in i){let N=i[O];for(let z in N){let W=N[z];if(W[U.id]===void 0)continue;let Z=W[U.id];for(let G in Z)u(Z[G].object),delete Z[G];delete W[U.id]}}}function T(U){for(let O in i){let N=i[O],z=U.isInstancedMesh===!0?U.id:0,W=N[z];if(W!==void 0){for(let Z in W){let G=W[Z];for(let $ in G)u(G[$].object),delete G[$];delete W[Z]}delete N[z],Object.keys(N).length===0&&delete i[O]}}}function I(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function JM(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $M(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==di&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==ei&&!T&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(At("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&At("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&At("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:S}}function KM(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Di,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,y=_*4,M=m.clippingState||null;l.value=M,M=u(p,h,y,f);for(let b=0;b!==y;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=f;y!==v;++y,M+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var hg=256,QM=3,jM=20,Ig=256,Lg=16,tS=3,eS=new C,iS=new ht,gr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=eS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(iS));let g=new lr(i,n,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hg,nc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Ln?this._setSize(t.image.length===0?hg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qh(t,!1,!1),i=Math.log2(t)-QM;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nS(),this._integrationMaterial=sS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lg);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-tS)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ig*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rS());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function nS(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ig}u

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
	`)}function sS(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lg}},`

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
	`)}function rS(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jM}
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
	`)}function aS(s){let t=new WeakMap,e=new WeakMap,i=null;function n(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===hr||f===dr)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new La(p.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===hr||f===dr,v=f===ji||f===Ln;if(p||v){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new gr(s)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new gr(s)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===hr?h.mapping=ji:f===dr&&(h.mapping=Ln),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function oS(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ui("WebGLRenderer: "+i+" extension not supported."),n}}}function lS(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?$s:Js,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){let x=v.array;m=v.version;for(let T=0,I=0;T<_;T+=3){let A=x[T+0],U=x[T+1],O=x[T+2];b[I++]=A,b[I++]=U,b[I++]=U,b[I++]=O,b[I++]=O,b[I++]=A}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let I=x+0,A=x+1,U=x+2;b[T++]=I,b[T++]=A,b[T++]=A,b[T++]=U,b[T++]=U,b[T++]=I}}M.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function cS(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function hS(s,t,e){let i=new WeakMap,n=new fe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*d),x=new Xs(S,M,b,d);x.type=ei,x.needsUpdate=!0;let T=y*4;for(let A=0;A<d;A++){let U=g[A],O=m[A],N=_[A],z=M*b*4*A;for(let W=0;W<U.count;W++){let Z=W*T;f===!0&&(n.fromBufferAttribute(U,W),S[z+Z+0]=n.x,S[z+Z+1]=n.y,S[z+Z+2]=n.z,S[z+Z+3]=0),p===!0&&(n.fromBufferAttribute(O,W),S[z+Z+4]=n.x,S[z+Z+5]=n.y,S[z+Z+6]=n.z,S[z+Z+7]=0),v===!0&&(n.fromBufferAttribute(N,W),S[z+Z+8]=n.x,S[z+Z+9]=n.y,S[z+Z+10]=n.z,S[z+Z+11]=N.itemSize===4?n.w:1)}}h={count:d,texture:x,size:new Q(M,b)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function dS(s,t,e,i,n){let r=new WeakMap;function a(c){let u=n.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var fS={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function pS(s,t,e,i,n,r){let a=new Le(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ft;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Yt(u,d),f=new Qn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,y=[],M=!1,b=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let T=0;T<y.length;T++){let I=y[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,T=a.height;y.length>0&&o===null&&(o=new Le(x,T,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Le(x,T,{type:We,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&y.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ki(x,T),r===!0&&(c.format=vn,c.type=As)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<y.length;A++){let U=y[A];U.setSize&&U.setSize(x,T),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===gn&&y.length===0)return!1;if(_=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=gn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),T=(x-b)/1e3;b=x;let I=a,A=o;for(let U=0;U<y.length;U++){let O=y[U];O.enabled!==!1&&(O.render(S,A,I,T),O.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},_e.getTransfer(p)===Ae&&(d.defines.SRGB_TRANSFER="");let U=fS[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(h,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dg=new Fe,Ng=new Ki(1,1),Ug=new ea(1),Fg=new Xs,Og=new Xn,Bg=new gs,dg=[],fg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function Na(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=dg[n];if(r===void 0&&(r=new Float32Array(n),dg[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Xh(s,t){let e=fg[t];e===void 0&&(e=new Int32Array(t),fg[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function mS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function vS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function xS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function _S(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;gg.set(i),s.uniformMatrix2fv(this.addr,!1,gg),si(e,i)}}function yS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;mg.set(i),s.uniformMatrix3fv(this.addr,!1,mg),si(e,i)}}function MS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;pg.set(i),s.uniformMatrix4fv(this.addr,!1,pg),si(e,i)}}function SS(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function ES(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function TS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function wS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function AS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function RS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function CS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function Yh(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function PS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Yh(Ng):r=Dg,e.setTexture2D(t||r,n)}function IS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Og,n)}function LS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Yh(Ug):r=Bg,e.setTextureCube(t||r,n)}function DS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Fg,n)}function NS(s){switch(s){case 5126:return mS;case 35664:return gS;case 35665:return vS;case 35666:return xS;case 35674:return _S;case 35675:return yS;case 35676:return MS;case 5124:case 35670:return SS;case 35667:case 35671:return bS;case 35668:case 35672:return ES;case 35669:case 35673:return TS;case 5125:return wS;case 36294:return AS;case 36295:return RS;case 36296:return CS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return LS;case 36289:case 36303:case 36311:case 36292:return DS}}function US(s,t){s.uniform1fv(this.addr,t)}function FS(s,t){let e=Na(t,this.size,2);s.uniform2fv(this.addr,e)}function OS(s,t){let e=Na(t,this.size,3);s.uniform3fv(this.addr,e)}function BS(s,t){let e=Na(t,this.size,4);s.uniform4fv(this.addr,e)}function zS(s,t){let e=Na(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function HS(s,t){let e=Na(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function VS(s,t){let e=Na(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function GS(s,t){s.uniform1iv(this.addr,t)}function kS(s,t){s.uniform2iv(this.addr,t)}function WS(s,t){s.uniform3iv(this.addr,t)}function qS(s,t){s.uniform4iv(this.addr,t)}function XS(s,t){s.uniform1uiv(this.addr,t)}function YS(s,t){s.uniform2uiv(this.addr,t)}function ZS(s,t){s.uniform3uiv(this.addr,t)}function JS(s,t){s.uniform4uiv(this.addr,t)}function $S(s,t,e){let i=this.cache,n=t.length,r=Xh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Yh(Ng):a=Dg;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function KS(s,t,e){let i=this.cache,n=t.length,r=Xh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Og,r[a])}function QS(s,t,e){let i=this.cache,n=t.length,r=Xh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Yh(Ug):a=Bg;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function jS(s,t,e){let i=this.cache,n=t.length,r=Xh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Fg,r[a])}function t1(s){switch(s){case 5126:return US;case 35664:return FS;case 35665:return OS;case 35666:return BS;case 35674:return zS;case 35675:return HS;case 35676:return VS;case 5124:case 35670:return GS;case 35667:case 35671:return kS;case 35668:case 35672:return WS;case 35669:case 35673:return qS;case 5125:return XS;case 36294:return YS;case 36295:return ZS;case 36296:return JS;case 35678:case 36198:case 36298:case 36306:case 35682:return $S;case 35679:case 36299:case 36307:return KS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return jS}}var vp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=NS(e.type)}},xp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},_p=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},pp=/(\w+)(\])?(\[|\.)?/g;function vg(s,t){s.seq.push(t),s.map[t.id]=t}function e1(s,t,e){let i=s.name,n=i.length;for(pp.lastIndex=0;;){let r=pp.exec(i),a=pp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){vg(e,c===void 0?new vp(o,s,t):new xp(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new _p(o),vg(e,d)),e=d}}}var Ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function xg(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var i1=37297,n1=0;function s1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var _g=new oe;function r1(s){_e._getMatrix(_g,_e.workingColorSpace,s);let t=`mat3( ${_g.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return At("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yg(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s1(s.getShaderSource(t),o)}else return r}function a1(s,t){let e=r1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Sh]:"Linear",[bh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Ma]:"Custom"};function l1(s,t){let e=o1[t];return e===void 0?(At("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kh=new C;function c1(){_e.getLuminanceCoefficients(kh);let s=kh.x.toFixed(4),t=kh.y.toFixed(4),e=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function h1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rc(s){return s!==""}function Mg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(s){return s.replace(f1,p1)}function p1(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yp(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(s){return s.replace(m1,g1)}function g1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Eg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var v1={[Ts]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function x1(s){return v1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Ln]:"ENVMAP_MODE_REFRACTION"};function y1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[ya]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Ff]:"ENVMAP_BLENDING_ADD"};function S1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M1[s.combine]||"ENVMAP_BLENDING_NONE"}function b1(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=x1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=y1(e),d=S1(e),h=u1(e),f=h1(r),p=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rc).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rc).join(`
`),g.length>0&&(g+=`
`)):(v=[Eg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),g=[Eg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?pe.tonemapping_pars_fragment:"",e.toneMapping!==gn?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rc).join(`
`)),a=yp(a),a=Mg(a,e),a=Sg(a,e),o=yp(o),o=Mg(o,e),o=Sg(o,e),a=bg(a),o=bg(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,y=m+g+o,M=xg(n,n.VERTEX_SHADER,_),b=xg(n,n.FRAGMENT_SHADER,y);n.attachShader(p,M),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(M)||"",N=n.getShaderInfoLog(b)||"",z=U.trim(),W=O.trim(),Z=N.trim(),G=!0,$=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,b);else{let Y=yg(n,M,"vertex"),tt=yg(n,b,"fragment");kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+Y+`
`+tt)}else z!==""?At("WebGLProgram: Program Info Log:",z):(W===""||Z==="")&&($=!1);$&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:g}})}n.deleteShader(M),n.deleteShader(b),x=new Ia(n,p),T=d1(n,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,i1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var E1=0,Mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sp(t),e.set(t,i)),i}},Sp=class{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}};function T1(s){return s===xn||s===Ca||s===Pa}function w1(s,t,e,i,n,r){let a=new Ys,o=new Mp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,I,A,U,O){let N=A.fog,z=U.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,Z),$=h[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&At("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ct=tt!==void 0?tt.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let X,R,rt,Rt;if($){let Et=_n[$];X=Et.vertexShader,R=Et.fragmentShader}else{X=x.vertexShader,R=x.fragmentShader;let Et=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,Et,me),rt=Et.id,Rt=me.id}let Vt=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),Wt=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,qt=!!x.map,ce=!!x.matcap,jt=!!G,nt=jt&&G.isPMREMTexture===!0,xt=!!x.aoMap,dt=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,ne=!!x.displacementMap,Xt=!!x.emissiveMap,re=!!x.metalnessMap,xe=!!x.roughnessMap,Bt=x.anisotropy>0,F=x.clearcoat>0,be=x.diffuseRoughness>0,de=x.dispersion>0,Ee=x.retroreflectivity>0,ut=x.iridescence>0,Ne=x.sheen>0,$t=x.transmission>0,te=Bt&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,st=be&&!!x.diffuseRoughnessMap,it=ut&&!!x.iridescenceMap,ft=ut&&!!x.iridescenceThicknessMap,gt=Ne&&!!x.sheenColorMap,K=Ne&&!!x.sheenRoughnessMap,j=!!x.specularMap,yt=!!x.specularColorMap,Ut=!!x.specularIntensityMap,D=$t&&!!x.transmissionMap,J=$t&&!!x.thicknessMap,ot=!!x.gradientMap,pt=!!x.alphaMap,mt=x.alphaTest>0,Ct=!!x.alphaHash,Qt=!!x.extensions,at=gn;x.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(at=s.toneMapping);let ue=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Gt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:R,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&U.instanceColor!==null,instancingMorph:Wt&&U.morphTexture!==null,outputColorSpace:Vt===null?s.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:ce,envMap:jt,envMapMode:jt&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?ue.length-1:null,envMapSize:nt?ue[0].width:null,aoMap:xt,lightMap:dt,bumpMap:Lt,normalMap:St,displacementMap:ne,emissiveMap:Xt,normalMapObjectSpace:St&&x.normalMapType===qf,normalMapTangentSpace:St&&x.normalMapType===Dn,packedNormalMap:St&&x.normalMapType===Dn&&T1(x.normalMap.format),metalnessMap:re,roughnessMap:xe,anisotropy:Bt,anisotropyMap:te,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:be,diffuseRoughnessMap:st,dispersion:de,retroreflection:Ee,iridescence:ut,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Ne,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:yt,specularIntensityMap:Ut,transmission:$t,transmissionMap:D,thicknessMap:J,gradientMap:ot,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:Ct,combine:x.combine,mapUv:qt&&f(x.map.channel),aoMapUv:xt&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:Lt&&f(x.bumpMap.channel),normalMapUv:St&&f(x.normalMap.channel),displacementMapUv:ne&&f(x.displacementMap.channel),emissiveMapUv:Xt&&f(x.emissiveMap.channel),metalnessMapUv:re&&f(x.metalnessMap.channel),roughnessMapUv:xe&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:yt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ut&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(St||Bt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(qt||pt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ve,flipSided:x.side===li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=h[x.type],I;if(T){let A=_n[T];I=rp.clone(A.uniforms)}else I=x.uniforms;return I}function y(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new b1(s,T,x,n),c.push(I),u.set(T,I)),I}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function A1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function R1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Tg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wg(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,g,m){let _=s[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},s[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function l(h,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(h,f,p,v,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):e.push(y)}function c(h,f,p,v,g,m){let _=o(h,f,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||R1),i.length>1&&i.sort(f||Tg),n.length>1&&n.sort(f||Tg)}function d(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:u}}function C1(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new wg,s.set(i,[a])):n>=r.length?(a=new wg,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function P1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new ht};break;case"SpotLight":e={position:new C,direction:new C,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function I1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var L1=0;function D1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N1(s){let t=new P1,e=I1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new Ht,a=new Ht;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,g=0,m=0,_=0,y=0,M=0,b=0,S=0,x=0,T=0,I=0;c.sort(D1);for(let U=0,O=c.length;U<O;U++){let N=c[U],z=N.color,W=N.intensity,Z=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xn?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=z.r*W,d+=z.g*W,h+=z.b*W;else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,tt=e.get(N);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=G;let ct=Y.getViewportCount();for(let bt=0;bt<ct;bt++)i.sunShadowMatrix[v+bt]=Y.getMatrix(bt),i.sunShadowCascade[v+bt]=Y._cascadeData[bt];v+=ct,p++}i.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,tt=e.get(N);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=N.shadow.matrix,b++}i.directional[g]=$,g++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(z).multiplyScalar(W),$.distance=Z,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,i.spot[_]=$;let Y=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,Y.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[_]=Y.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=G,x++}_++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(z).multiplyScalar(W),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=$,y++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let Y=N.shadow,tt=e.get(N);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=N.shadow.matrix,S++}i.point[m]=$,m++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(W),$.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[M]=$,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let A=i.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=T,i.version=L1++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ag(s){let t=new N1(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U1(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ag(s),t.set(n,[o])):r>=a.length?(o=new Ag(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`,B1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],z1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Rg=new Ht,sc=new C,mp=new C;function H1(s,t,e){let i=new An,n=new Q,r=new Q,a=new fe,o=new Ms,l=new ha,c={},u=e.maxTextureSize,d={[ts]:li,[li]:ts,[Ve]:Ve},h=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ft;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Yt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===_f&&(At("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let I=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=S.length;z<W;z++){let Z=S[z],G=Z.shadow;if(G===void 0){At("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let $=G.getFrameExtents();n.multiply($),r.copy(G.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/$.x),n.x=r.x*$.x,G.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/$.y),n.y=r.y*$.y,G.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===cr){if(Z.isPointLight){At("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Le(n.x,n.y,{format:xn,type:We,minFilter:le,magFilter:le,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new Ki(n.x,n.y,ei),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=dn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe}else Z.isPointLight?(G.map=new La(n.x),G.map.depthTexture=new ea(n.x,Ii)):(G.map=new Le(n.x,n.y),G.map.depthTexture=new Ki(n.x,n.y,Ii)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=dn,this.type===Ts?(G.map.depthTexture.compareFunction=Y?Oh:Fh,G.map.depthTexture.minFilter=le,G.map.depthTexture.magFilter=le):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,T);let ct=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let bt=0;bt<tt;bt++){let X=G.getCamera(bt);if(Z.isPointLight){let R=G.camera,rt=G.matrix,Rt=Z.distance||R.far;Rt!==R.far&&(R.far=Rt,R.updateProjectionMatrix()),sc.setFromMatrixPosition(Z.matrixWorld),R.position.copy(sc),mp.copy(R.position),mp.add(B1[bt]),R.up.copy(z1[bt]),R.lookAt(mp),R.updateMatrixWorld(),rt.makeTranslation(-sc.x,-sc.y,-sc.z),Rg.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rg,R.coordinateSystem,R.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(G.map),s.clear());let R=G.getViewport(bt);a.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),O.viewport(a)}i=G.getFrustum(bt),M(x,T,X,Z,ct,this.type)}G.isPointLightShadow!==!0&&this.type===cr&&_(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,A,U)};function _(S,x){let T=t.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Le(n.x,n.y,{format:xn,type:We}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,T,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,T,f,v,null)}function y(S,x,T,I){let A=null,U=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)A=U;else if(A=T.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,N=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let W=z[N];W===void 0&&(W=A.clone(),z[N]=W,x.addEventListener("dispose",b)),A=W}if(A.visible=x.visible,A.wireframe=x.wireframe,I===cr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=s.properties.get(A);O.light=T}return A}function M(S,x,T,I,A,U){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===cr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let z=t.update(S),W=S.material;if(Array.isArray(W)){let Z=z.groups;for(let G=0,$=Z.length;G<$;G++){let Y=Z[G],tt=W[Y.materialIndex];if(tt&&tt.visible){let ct=y(S,tt,I,U);S.onBeforeShadow(s,S,x,T,z,ct,Y),s.renderBufferDirect(T,null,z,ct,S,Y),S.onAfterShadow(s,S,x,T,z,ct,Y)}}}else if(W.visible){let Z=y(S,W,I,U);S.onBeforeShadow(s,S,x,T,z,Z,null),s.renderBufferDirect(T,null,z,Z,S,null),S.onAfterShadow(s,S,x,T,z,Z,null)}}let N=S.children;for(let z=0,W=N.length;z<W;z++)M(N[z],x,T,I,A,U)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let I=c[T],A=S.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function V1(s,t){function e(){let D=!1,J=new fe,ot=null,pt=new fe(0,0,0,0);return{setMask:function(mt){ot!==mt&&!D&&(s.colorMask(mt,mt,mt,mt),ot=mt)},setLocked:function(mt){D=mt},setClear:function(mt,Ct,Qt,at,ue){ue===!0&&(mt*=at,Ct*=at,Qt*=at),J.set(mt,Ct,Qt,at),pt.equals(J)===!1&&(s.clearColor(mt,Ct,Qt,at),pt.copy(J))},reset:function(){D=!1,ot=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,ot=null,pt=null,mt=null;return{setReversed:function(Ct){if(J!==Ct){let Qt=t.get("EXT_clip_control");Ct?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),J=Ct;let at=mt;mt=null,this.setClear(at)}},getReversed:function(){return J},setTest:function(Ct){Ct?lt(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(Ct){ot!==Ct&&!D&&(s.depthMask(Ct),ot=Ct)},setFunc:function(Ct){if(J&&(Ct=K0[Ct]),pt!==Ct){switch(Ct){case ao:s.depthFunc(s.NEVER);break;case oo:s.depthFunc(s.ALWAYS);break;case lo:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case co:s.depthFunc(s.EQUAL);break;case uo:s.depthFunc(s.GEQUAL);break;case ho:s.depthFunc(s.GREATER);break;case fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Ct}},setLocked:function(Ct){D=Ct},setClear:function(Ct){mt!==Ct&&(mt=Ct,J&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){D=!1,ot=null,pt=null,mt=null,J=!1}}}function n(){let D=!1,J=null,ot=null,pt=null,mt=null,Ct=null,Qt=null,at=null,ue=null;return{setTest:function(Gt){D||(Gt?lt(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(Gt){J!==Gt&&!D&&(s.stencilMask(Gt),J=Gt)},setFunc:function(Gt,Et,me){(ot!==Gt||pt!==Et||mt!==me)&&(s.stencilFunc(Gt,Et,me),ot=Gt,pt=Et,mt=me)},setOp:function(Gt,Et,me){(Ct!==Gt||Qt!==Et||at!==me)&&(s.stencilOp(Gt,Et,me),Ct=Gt,Qt=Et,at=me)},setLocked:function(Gt){D=Gt},setClear:function(Gt){ue!==Gt&&(s.clearStencil(Gt),ue=Gt)},reset:function(){D=!1,J=null,ot=null,pt=null,mt=null,Ct=null,Qt=null,at=null,ue=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,y=null,M=null,b=null,S=null,x=null,T=new ht(0,0,0),I=0,A=!1,U=null,O=null,N=null,z=null,W=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=$>=2);let tt=null,ct={},bt=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),R=new fe().fromArray(bt),rt=new fe().fromArray(X);function Rt(D,J,ot,pt){let mt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(D,Ct),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<ot;Qt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(J+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return Ct}let Vt={};Vt[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Vt[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Vt[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(Ws),St(!1),ne(xh),lt(s.CULL_FACE),dt(ws);function lt(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function Wt(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Se(D,J){return D===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===J&&h[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),h[s.DRAW_FRAMEBUFFER]=J,h[s.READ_FRAMEBUFFER]=J,!0):h[D]===J?!1:(s.bindFramebuffer(D,J),h[D]=J,!0)}function qt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),h[D]||null}function ce(D,J){let ot=p,pt=!1;if(D){ot=f.get(J),ot===void 0&&(ot=[],f.set(J,ot));let mt=D.textures;if(ot.length!==mt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Qt=mt.length;Ct<Qt;Ct++)ot[Ct]=s.COLOR_ATTACHMENT0+Ct;ot.length=mt.length,pt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,pt=!0);pt&&s.drawBuffers(ot)}function jt(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let nt={[In]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};nt[Sf]=s.MIN,nt[bf]=s.MAX;let xt={[Ef]:s.ZERO,[ii]:s.ONE,[Tf]:s.SRC_COLOR,[Mh]:s.SRC_ALPHA,[Pf]:s.SRC_ALPHA_SATURATE,[Rf]:s.DST_COLOR,[wf]:s.DST_ALPHA,[vl]:s.ONE_MINUS_SRC_COLOR,[es]:s.ONE_MINUS_SRC_ALPHA,[Cf]:s.ONE_MINUS_DST_COLOR,[Af]:s.ONE_MINUS_DST_ALPHA,[If]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[Df]:s.CONSTANT_ALPHA,[Nf]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,J,ot,pt,mt,Ct,Qt,at,ue,Gt){if(D===ws){g===!0&&(Wt(s.BLEND),g=!1);return}if(g===!1&&(lt(s.BLEND),g=!0),D!==Pi){if(D!==m||Gt!==A){if((_!==In||b!==In)&&(s.blendEquation(s.FUNC_ADD),_=In,b=In),Gt)switch(D){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",D);break}else switch(D){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,T.set(0,0,0),I=0,m=D,A=Gt}return}mt=mt||J,Ct=Ct||ot,Qt=Qt||pt,(J!==_||mt!==b)&&(s.blendEquationSeparate(nt[J],nt[mt]),_=J,b=mt),(ot!==y||pt!==M||Ct!==S||Qt!==x)&&(s.blendFuncSeparate(xt[ot],xt[pt],xt[Ct],xt[Qt]),y=ot,M=pt,S=Ct,x=Qt),(at.equals(T)===!1||ue!==I)&&(s.blendColor(at.r,at.g,at.b,ue),T.copy(at),I=ue),m=D,A=!1}function Lt(D,J){D.side===Ve?Wt(s.CULL_FACE):lt(s.CULL_FACE);let ot=D.side===li;J&&(ot=!ot),St(ot),D.blending===ur&&D.transparent===!1?dt(ws):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;o.setTest(pt),pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(D){U!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),U=D)}function ne(D){D!==vf?(lt(s.CULL_FACE),D!==O&&(D===xh?s.cullFace(s.BACK):D===xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),O=D}function Xt(D){D!==N&&(G&&s.lineWidth(D),N=D)}function re(D,J,ot){D?(lt(s.POLYGON_OFFSET_FILL),(z!==J||W!==ot)&&(z=J,W=ot,a.getReversed()&&(J=-J,ot=-ot),s.polygonOffset(J,ot))):Wt(s.POLYGON_OFFSET_FILL)}function xe(D){D?lt(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function Bt(D){D===void 0&&(D=s.TEXTURE0+Z-1),tt!==D&&(s.activeTexture(D),tt=D)}function F(D,J,ot){ot===void 0&&(tt===null?ot=s.TEXTURE0+Z-1:ot=tt);let pt=ct[ot];pt===void 0&&(pt={type:void 0,texture:void 0},ct[ot]=pt),(pt.type!==D||pt.texture!==J)&&(tt!==ot&&(s.activeTexture(ot),tt=ot),s.bindTexture(D,J||Vt[D]),pt.type=D,pt.texture=J)}function be(){let D=ct[tt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function de(){try{s.compressedTexImage2D(...arguments)}catch(D){kt("WebGLState:",D)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(D){kt("WebGLState:",D)}}function ut(){try{s.texSubImage2D(...arguments)}catch(D){kt("WebGLState:",D)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(D){kt("WebGLState:",D)}}function $t(){try{s.compressedTexSubImage2D(...arguments)}catch(D){kt("WebGLState:",D)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(D){kt("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){kt("WebGLState:",D)}}function w(){try{s.texStorage3D(...arguments)}catch(D){kt("WebGLState:",D)}}function k(){try{s.texImage2D(...arguments)}catch(D){kt("WebGLState:",D)}}function st(){try{s.texImage3D(...arguments)}catch(D){kt("WebGLState:",D)}}function it(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function ft(D,J){d[D]!==J&&(s.pixelStorei(D,J),d[D]=J)}function gt(D){R.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),R.copy(D))}function K(D){rt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function j(D,J){let ot=c.get(J);ot===void 0&&(ot=new WeakMap,c.set(J,ot));let pt=ot.get(D);pt===void 0&&(pt=s.getUniformBlockIndex(J,D.name),s.uniformBlockBinding(J,pt,pt),ot.set(D,pt))}function yt(D,J,ot){let mt=c.get(J).get(D);l[mt]!==ot&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,ot),l[mt]=ot)}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},tt=null,ct={},h={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,y=null,M=null,b=null,S=null,x=null,T=new ht(0,0,0),I=0,A=!1,U=null,O=null,N=null,z=null,W=null,R.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Wt,bindFramebuffer:Se,getBoundFramebuffer:qt,drawBuffers:ce,useProgram:jt,setBlending:dt,setMaterial:Lt,setFlipSided:St,setCullFace:ne,setLineWidth:Xt,setPolygonOffset:re,setScissorTest:xe,activeTexture:Bt,bindTexture:F,unbindTexture:be,compressedTexImage2D:de,compressedTexImage3D:Ee,texImage2D:k,texImage3D:st,pixelStorei:ft,getParameter:it,updateUBOMapping:j,uniformBlockBinding:yt,texStorage2D:P,texStorage3D:w,texSubImage2D:ut,texSubImage3D:Ne,compressedTexSubImage2D:$t,compressedTexSubImage3D:te,scissor:gt,viewport:K,reset:Ut}}function G1(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function m(P,w){return g?new OffscreenCanvas(P,w):Yr("canvas")}function _(P,w,k){let st=1,it=te(P);if((it.width>k||it.height>k)&&(st=k/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ft=Math.floor(st*it.width),gt=Math.floor(st*it.height);h===void 0&&(h=m(ft,gt));let K=w?m(ft,gt):h;return K.width=ft,K.height=gt,K.getContext("2d").drawImage(P,0,0,ft,gt),At("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+gt+")."),K}else return"data"in P&&At("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function y(P){return P.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,k,st,it,ft=!1){if(P!==null){if(s[P]!==void 0)return s[P];At("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||At("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),k===s.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),w===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),k===s.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(k===s.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),k===s.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let j=ft?Xr:_e.getTransfer(it);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=j===Ae?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),k===s.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(P,w){let k;return P?w===null||w===Ii||w===As?k=s.DEPTH24_STENCIL8:w===ei?k=s.DEPTH32F_STENCIL8:w===fr&&(k=s.DEPTH24_STENCIL8,At("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===As?k=s.DEPTH_COMPONENT24:w===ei?k=s.DEPTH_COMPONENT32F:w===fr&&(k=s.DEPTH_COMPONENT16),k}function T(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pe&&P.minFilter!==le?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);i.get(P).__ref=w,p.add(w),v.register(P,w,w)}function A(P){let w=i.get(P).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function U(P){N(P.target)}function O(P){z(P.target)}function N(P){P.removeEventListener("dispose",U),A(P),Z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function z(P){P.removeEventListener("dispose",O),A(P),$(P)}function W(){for(let P of p){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):N(w))}p.clear(),d.clear()}function Z(P){let w=i.get(P);if(w.__webglInit===void 0)return;let k=P.source,st=f.get(k);if(st){let it=st[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(P),Object.keys(st).length===0&&f.delete(k)}i.remove(P)}function G(P){let w=i.get(P);s.deleteTexture(w.__webglTexture);let k=P.source,st=f.get(k);delete st[w.__cacheKey],a.memory.textures--}function $(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&N(k),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ft=0;ft<w.__webglFramebuffer[it].length;ft++)s.deleteFramebuffer(w.__webglFramebuffer[it][ft]);else s.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)s.deleteFramebuffer(w.__webglFramebuffer[it]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=P.textures;for(let it=0,ft=st.length;it<ft;it++){let gt=i.get(st[it]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(st[it])}i.remove(P)}let Y=0;function tt(){Y=0}function ct(){return Y}function bt(P){Y=P}function X(){let P=Y;return P>=n.maxTextures&&At("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,P}function R(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function rt(P,w){let k=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let st=P.image;if(st===null)At("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)At("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(k,P,w);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+w)}function Rt(P,w){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){dt(k,P,w);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+w)}function Vt(P,w){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){dt(k,P,w);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+w)}function lt(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){Lt(k,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+w)}let Wt={[Ji]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[qn]:s.MIRRORED_REPEAT},Se={[Pe]:s.NEAREST,[Sa]:s.NEAREST_MIPMAP_NEAREST,[_l]:s.NEAREST_MIPMAP_LINEAR,[le]:s.LINEAR,[Rh]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},qt={[Yf]:s.NEVER,[Bh]:s.ALWAYS,[Zf]:s.LESS,[Fh]:s.LEQUAL,[Jf]:s.EQUAL,[Oh]:s.GEQUAL,[$f]:s.GREATER,[Kf]:s.NOTEQUAL};function ce(P,w){let k=w.magFilter,st=w.minFilter;if(w.type===ei&&w.format!==dn&&w.format!==vn&&t.has("OES_texture_float_linear")===!1&&((k!==Pe||st!==Pe&&st!==Sa)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pe,st=st!==Pe&&st!==le&&w.mipmaps.length>0?Sa:Pe),s.texParameteri(P,s.TEXTURE_WRAP_S,Wt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Wt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Wt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Se[k]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Se[st]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pe||w.minFilter!==_l&&w.minFilter!==Bi||w.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function jt(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",U),I(w));let st=w.source,it=f.get(st);it===void 0&&(it={},f.set(st,it));let ft=R(w);if(ft!==P.__cacheKey){it[ft]===void 0&&(it[ft]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),it[ft].usedTimes++;let gt=it[P.__cacheKey];gt!==void 0&&(it[P.__cacheKey].usedTimes--,gt.usedTimes===0&&G(w)),P.__cacheKey=ft,P.__webglTexture=it[ft].texture}return k}function nt(P,w,k){return Math.floor(Math.floor(P/k)/w)}function xt(P,w,k,st){let ft=P.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,k,st,w.data);else{ft.sort((Ut,D)=>Ut.start-D.start);let gt=0;for(let Ut=1;Ut<ft.length;Ut++){let D=ft[gt],J=ft[Ut],ot=D.start+D.count,pt=nt(J.start,w.width,4),mt=nt(D.start,w.width,4);J.start<=ot+1&&pt===mt&&nt(J.start+J.count-1,w.width,4)===pt?D.count=Math.max(D.count,J.start+J.count-D.start):(++gt,ft[gt]=J)}ft.length=gt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,D=ft.length;Ut<D;Ut++){let J=ft[Ut],ot=Math.floor(J.start/4),pt=Math.ceil(J.count/4),mt=ot%w.width,Ct=Math.floor(ot/w.width),Qt=pt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,mt,Ct,Qt,at,k,st,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function dt(P,w,k){let st=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=s.TEXTURE_3D);let it=jt(P,w),ft=w.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+k);let gt=i.get(ft);if(ft.version!==gt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let at=_e.getPrimaries(_e.workingColorSpace),ue=w.colorSpace===Nn?null:_e.getPrimaries(w.colorSpace),Gt=w.colorSpace===Nn||at===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,n.maxTextureSize);j=$t(w,j);let yt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),D=S(w.internalFormat,yt,Ut,w.normalized,w.colorSpace,w.isVideoTexture);ce(st,w);let J,ot=w.mipmaps,pt=w.isVideoTexture!==!0,mt=gt.__version===void 0||it===!0,Ct=ft.dataReady,Qt=T(w,j);if(w.isDepthTexture)D=x(w.format===vn,w.type),mt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,yt,Ut,null));else if(w.isDataTexture)if(ot.length>0){pt&&mt&&e.texStorage2D(s.TEXTURE_2D,Qt,D,ot[0].width,ot[0].height);for(let at=0,ue=ot.length;at<ue;at++)J=ot[at],pt?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,yt,Ut,J.data):e.texImage2D(s.TEXTURE_2D,at,D,J.width,J.height,0,yt,Ut,J.data);w.generateMipmaps=!1}else pt?(mt&&e.texStorage2D(s.TEXTURE_2D,Qt,D,j.width,j.height),Ct&&xt(w,j,yt,Ut)):e.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,yt,Ut,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,D,ot[0].width,ot[0].height,j.depth);for(let at=0,ue=ot.length;at<ue;at++)if(J=ot[at],w.format!==di)if(yt!==null)if(pt){if(Ct)if(w.layerUpdates.size>0){let Gt=Vh(J.width,J.height,w.format,w.type);for(let Et of w.layerUpdates){let me=J.data.subarray(Et*Gt/J.data.BYTES_PER_ELEMENT,(Et+1)*Gt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Et,J.width,J.height,1,yt,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,j.depth,yt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,D,J.width,J.height,j.depth,0,J.data,0,0);else At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,j.depth,yt,Ut,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,D,J.width,J.height,j.depth,0,yt,Ut,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pt&&mt&&e.texStorage2D(s.TEXTURE_2D,Qt,D,ot[0].width,ot[0].height);for(let at=0,ue=ot.length;at<ue;at++)J=ot[at],w.format!==di?yt!==null?pt?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,yt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,at,D,J.width,J.height,0,J.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,yt,Ut,J.data):e.texImage2D(s.TEXTURE_2D,at,D,J.width,J.height,0,yt,Ut,J.data)}else if(w.isDataArrayTexture)if(pt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,D,j.width,j.height,j.depth),Ct)if(w.layerUpdates.size>0){let at=Vh(j.width,j.height,w.format,w.type);for(let ue of w.layerUpdates){let Gt=j.data.subarray(ue*at/j.data.BYTES_PER_ELEMENT,(ue+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,j.width,j.height,1,yt,Ut,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,yt,Ut,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,yt,Ut,j.data);else if(w.isData3DTexture)pt?(mt&&e.texStorage3D(s.TEXTURE_3D,Qt,D,j.width,j.height,j.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,yt,Ut,j.data)):e.texImage3D(s.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,yt,Ut,j.data);else if(w.isFramebufferTexture){if(mt)if(pt)e.texStorage2D(s.TEXTURE_2D,Qt,D,j.width,j.height);else{let at=j.width,ue=j.height;for(let Gt=0;Gt<Qt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,D,at,ue,0,yt,Ut,null),at>>=1,ue>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),d.add(w),at.onpaint=me=>{let Oe=me.changedElements;for(let Qe of d)Oe.includes(Qe.image)&&(Qe.needsUpdate=!0)},at.requestPaint();return}let ue;try{ue=at.getElementImageDefaultSize(j)}catch(me){if(me.name!=="InvalidStateError")throw me;at.requestPaint();return}let Gt=Math.ceil(ue.width),Et=Math.ceil(ue.height);if(Gt===0||Et===0)return;(mt||P.__width!==Gt||P.__height!==Et)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,Et,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Gt,P.__height=Et),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Gt,height:Et}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&mt){let at=te(ot[0]);e.texStorage2D(s.TEXTURE_2D,Qt,D,at.width,at.height)}for(let at=0,ue=ot.length;at<ue;at++)J=ot[at],pt?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,yt,Ut,J):e.texImage2D(s.TEXTURE_2D,at,D,yt,Ut,J);w.generateMipmaps=!1}else if(pt){if(mt){let at=te(j);e.texStorage2D(s.TEXTURE_2D,Qt,D,at.width,at.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ut,j)}else e.texImage2D(s.TEXTURE_2D,0,D,yt,Ut,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(st),gt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Lt(P,w,k){if(w.image.length!==6)return;let st=jt(P,w),it=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);let ft=i.get(it);if(it.version!==ft.__version||st===!0){e.activeTexture(s.TEXTURE0+k);let gt=_e.getPrimaries(_e.workingColorSpace),K=w.colorSpace===Nn?null:_e.getPrimaries(w.colorSpace),j=w.colorSpace===Nn||gt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Et=0;Et<6;Et++)!yt&&!Ut?D[Et]=_(w.image[Et],!0,n.maxCubemapSize):D[Et]=Ut?w.image[Et].image:w.image[Et],D[Et]=$t(w,D[Et]);let J=D[0],ot=r.convert(w.format,w.colorSpace),pt=r.convert(w.type),mt=S(w.internalFormat,ot,pt,w.normalized,w.colorSpace),Ct=w.isVideoTexture!==!0,Qt=ft.__version===void 0||st===!0,at=it.dataReady,ue=T(w,J);ce(s.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(mt=x(w.format===vn,w.type),Qt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,J.width,J.height,0,ot,pt,null)}else if(yt){Ct&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,mt,J.width,J.height);for(let Et=0;Et<6;Et++){Gt=D[Et].mipmaps;for(let me=0;me<Gt.length;me++){let Oe=Gt[me];w.format!==di?ot!==null?Ct?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,0,0,Oe.width,Oe.height,ot,Oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,mt,Oe.width,Oe.height,0,Oe.data):At("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,0,0,Oe.width,Oe.height,ot,pt,Oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,mt,Oe.width,Oe.height,0,ot,pt,Oe.data)}}}else{if(Gt=w.mipmaps,Ct&&Qt){Gt.length>0&&ue++;let Et=te(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ut){Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,D[Et].width,D[Et].height,ot,pt,D[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,D[Et].width,D[Et].height,0,ot,pt,D[Et].data);for(let me=0;me<Gt.length;me++){let Qe=Gt[me].image[Et].image;Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,0,0,Qe.width,Qe.height,ot,pt,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,mt,Qe.width,Qe.height,0,ot,pt,Qe.data)}}else{Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ot,pt,D[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,ot,pt,D[Et]);for(let me=0;me<Gt.length;me++){let Oe=Gt[me];Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,0,0,ot,pt,Oe.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,mt,ot,pt,Oe.image[Et])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ft.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function St(P,w,k,st,it,ft){let gt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=S(k.internalFormat,gt,K,k.normalized,k.colorSpace),yt=i.get(w),Ut=i.get(k);if(Ut.__renderTarget=w,!yt.__hasExternalTextures){let D=Math.max(1,w.width>>ft),J=Math.max(1,w.height>>ft);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,j,D,J,w.depth,0,gt,K,null):e.texImage2D(it,ft,j,D,J,0,gt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,it,Ut.__webglTexture,0,Ee(w)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,it,Ut.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,w,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let st=w.depthTexture,it=st&&st.isDepthTexture?st.type:null,ft=x(w.stencilBuffer,it),gt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(w),ft,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(w),ft,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ft,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,P)}else{let st=w.textures;for(let it=0;it<st.length;it++){let ft=st[it],gt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),j=S(ft.internalFormat,gt,K,ft.normalized,ft.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(w),j,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(w),j,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,j,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(P,w,k){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(w.depthTexture);it.__renderTarget=w;let ft=st?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||ft.width!==w.width||ft.height!==w.height)&&(ft.width=w.width,ft.height=w.height,w.depthTexture.needsUpdate=!0),st?lt(w.depthTexture,0):rt(w.depthTexture,0);let gt=it.__webglTexture,K=Ee(w),j=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,yt=w.depthTexture.format===vn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===dn)ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,j,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,yt,j,gt,0);else if(w.depthTexture.format===vn)ut(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,j,gt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,yt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(P){let w=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=st}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)Xt(w.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?Xt(w.__webglFramebuffer[0],P,0):Xt(w.__webglFramebuffer,P,0);else if(k){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[st],P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ft)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(P,w,k){let st=i.get(P);w!==void 0&&St(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&re(P)}function Bt(P){let w=P.texture,k=i.get(P),st=i.get(w);P.addEventListener("dispose",O),I(P);let it=P.textures,ft=P.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=w.version,a.memory.textures++),ft){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)k.__webglFramebuffer[K][j]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(gt)for(let K=0,j=it.length;K<j;K++){let yt=i.get(it[K]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ut(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let j=it[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let yt=r.convert(j.format,j.colorSpace),Ut=r.convert(j.type),D=S(j.internalFormat,yt,Ut,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=Ee(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ce(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(k.__webglFramebuffer[K][j],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else St(k.__webglFramebuffer[K],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=it.length;K<j;K++){let yt=it[K],Ut=i.get(yt),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Ut.__webglTexture),ce(D,yt),St(k.__webglFramebuffer,P,yt,s.COLOR_ATTACHMENT0+K,D,0),y(yt)&&M(D)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ce(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(k.__webglFramebuffer[j],P,w,s.COLOR_ATTACHMENT0,K,j);else St(k.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,K,0);y(w)?M(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&re(P)}function F(P){let w=P.textures;for(let k=0,st=w.length;k<st;k++){let it=w[k];if(y(it)&&it.mipmapsAutoUpdate===!0){let ft=b(P),gt=i.get(it).__webglTexture;e.bindTexture(ft,gt),M(ft),e.unbindTexture()}}}let be=[];function de(P){if(P.samples>0){if(ut(P)===!1){let w=P.textures,k=P.width,st=P.height,it=s.COLOR_BUFFER_BIT,ft=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(P),K=w.length>1;if(K)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let Ut=i.get(w[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ut,0)}s.blitFramebuffer(0,0,k,st,0,0,k,st,it,s.NEAREST),l===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&be.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let Ut=i.get(w[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ee(P){return Math.min(n.maxSamples,P.samples)}function ut(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function $t(P,w){let k=P.colorSpace,st=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==ki&&k!==Nn&&(_e.getTransfer(k)===Ae?(st!==di||it!==mi)&&At("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),w}function te(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=tt,this.getTextureUnits=ct,this.setTextureUnits=bt,this.setTexture2D=rt,this.setTexture2DArray=Rt,this.setTexture3D=Vt,this.setTextureCube=lt,this.rebindTextures=xe,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ut,this.dispose=W}function zg(s,t){function e(i,n=Nn){let r,a=_e.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return s.BYTE;if(i===Ph)return s.SHORT;if(i===fr)return s.UNSIGNED_SHORT;if(i===yl)return s.INT;if(i===Ii)return s.UNSIGNED_INT;if(i===ei)return s.FLOAT;if(i===We)return s.HALF_FLOAT;if(i===Dh)return s.ALPHA;if(i===ba)return s.RGB;if(i===di)return s.RGBA;if(i===dn)return s.DEPTH_COMPONENT;if(i===vn)return s.DEPTH_STENCIL;if(i===pr)return s.RED;if(i===Ea)return s.RED_INTEGER;if(i===xn)return s.RG;if(i===bl)return s.RG_INTEGER;if(i===El)return s.RGBA_INTEGER;if(i===Ta||i===wa||i===Aa||i===Ra)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===wl||i===Al||i===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ca||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===kl||i===Wl||i===ql||i===Xl||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===$l||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===jl||i===Pa||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ae({vertexShader:k1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends Ui{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding!="undefined",g=new bp,m={},_=e.getContextAttributes(),y=null,M=null,b=[],S=[],x=new Q,T=null,I=null,A=new Be;A.viewport=new fe;let U=new Be;U.viewport=new fe;let O=[A,U],N=new hl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let rt=b[R];return rt===void 0&&(rt=new Zs,b[R]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(R){let rt=b[R];return rt===void 0&&(rt=new Zs,b[R]=rt),rt.getGripSpace()},this.getHand=function(R){let rt=b[R];return rt===void 0&&(rt=new Zs,b[R]=rt),rt.getHandSpace()};function Z(R){let rt=S.indexOf(R.inputSource);if(rt===-1)return;let Rt=b[rt];Rt!==void 0&&(Rt.update(R.inputSource,R.frame,c||a),Rt.dispatchEvent({type:R.type,data:R.inputSource}))}function G(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",$);for(let R=0;R<b.length;R++){let rt=S[R];rt!==null&&(S[R]=null,b[R].disconnect(rt))}z=null,W=null,g.reset();for(let R in m)delete m[R];if(t.setRenderTarget(y),f=null,h=null,d=null,n=null,M=null,X.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let R=I.camera;R.fov=I.fov,R.zoom=I.zoom,R.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,i.isPresenting===!0&&At("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,i.isPresenting===!0&&At("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(R){if(n=R,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Vt=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?vn:dn,Vt=_.stencil?As:Ii);let Wt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Wt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Le(h.textureWidth,h.textureHeight,{format:di,type:mi,depthTexture:new Ki(h.textureWidth,h.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Le(f.framebufferWidth,f.framebufferHeight,{format:di,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),X.setContext(n),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(R){for(let rt=0;rt<R.removed.length;rt++){let Rt=R.removed[rt],Vt=S.indexOf(Rt);Vt>=0&&(S[Vt]=null,b[Vt].disconnect(Rt))}for(let rt=0;rt<R.added.length;rt++){let Rt=R.added[rt],Vt=S.indexOf(Rt);if(Vt===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=S.length){S.push(Rt),Vt=Wt;break}else if(S[Wt]===null){S[Wt]=Rt,Vt=Wt;break}if(Vt===-1)break}let lt=b[Vt];lt&&lt.connect(Rt)}}function Y(R,rt){rt===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(rt.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(n===null)return;let rt=R.near,Rt=R.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),N.near=U.near=A.near=rt,N.far=U.far=A.far=Rt,(z!==N.near||W!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,W=N.far),N.layers.mask=R.layers.mask|6,A.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Vt=R.parent,lt=N.cameras;Y(N,Vt);for(let Wt=0;Wt<lt.length;Wt++)Y(lt[Wt],Vt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&R.isPerspectiveCamera&&(I={camera:R,fov:R.fov,zoom:R.zoom}),tt(R,N,Vt)};function tt(R,rt,Rt){Rt===null?R.matrix.copy(rt.matrixWorld):(R.matrix.copy(Rt.matrixWorld),R.matrix.invert(),R.matrix.multiply(rt.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(rt.projectionMatrix),R.projectionMatrixInverse.copy(rt.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=qs*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(R){l=R,h!==null&&(h.fixedFoveation=R),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(R){return m[R]};let ct=null;function bt(R,rt){if(u=rt.getViewerPose(c||a),p=rt,u!==null){let Rt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Vt=!1;Rt.length!==N.cameras.length&&(N.cameras.length=0,Vt=!0);for(let qt=0;qt<Rt.length;qt++){let ce=Rt[qt],jt=null;if(f!==null)jt=f.getViewport(ce);else{let xt=d.getViewSubImage(h,ce);jt=xt.viewport,qt===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let nt=O[qt];nt===void 0&&(nt=new Be,nt.layers.enable(qt),nt.viewport=new fe,O[qt]=nt),nt.matrix.fromArray(ce.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ce.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(jt.x,jt.y,jt.width,jt.height),qt===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Vt===!0&&N.cameras.push(nt)}let lt=n.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let qt=d.getDepthInformation(Rt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,n.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let qt=0;qt<Rt.length;qt++){let ce=Rt[qt].camera;if(ce){let jt=m[ce];jt||(jt=new ia,m[ce]=jt);let nt=d.getCameraImage(ce);jt.sourceTexture=nt}}}}for(let Rt=0;Rt<b.length;Rt++){let Vt=S[Rt],lt=b[Rt];Vt!==null&&lt!==void 0&&lt.update(Vt,rt,c||a)}ct&&ct(R,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let X=new Cg;X.setAnimationLoop(bt),this.setAnimationLoop=function(R){ct=R},this.dispose=function(){}}},q1=new Ht,Hg=new oe;Hg.set(-1,0,0,0,1,0,0,0,1);function X1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,sp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===li&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===li&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===li&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Y1(s,t,e,i){let n={},r={};function a(_,y){let M=y.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,y){let M=n[_.id];M===void 0&&(p(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",g));let b=y.program;i.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=s.createBuffer(),M=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=n[_.id],M=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let T=M[S];if(Array.isArray(T))for(let I=0,A=T.length;I<A;I++)u(T[I],S,I,b);else u(T,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,y,M,b){if(h(_,y,M,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let A=x[I],U=v(A,!0);d(A,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function h(_,y,M,b){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let T=b[x],I=!1;for(let A=0;A<S.length;A++)f(S[A],T,A)===!0&&(I=!0);return I}return f(S,b,x)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,b=16;for(let x=0,T=y.length;x<T;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,U=I.length;A<U;A++){let O=I[A],N=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(y[x])||Array.isArray(O.value),W=M;for(let G=0,$=N.length;G<$;G++){let Y=N[G],tt=v(Y,z),ct=M%b,bt=ct%tt.boundary,X=ct+bt;M+=bt,X!==0&&b-X<tt.storage&&(M+=b-X),G===0&&(W=M),M+=tt.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?At("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):At("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function J1(){return Fn===null&&(Fn=new $e(Z1,16,16,xn,We),Fn.name="DFG_LUT",Fn.minFilter=le,Fn.magFilter=le,Fn.wrapS=ci,Fn.wrapT=ci,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ac=class{constructor(t={}){let{canvas:e=Qf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=mi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([El,bl,Ea]),m=new Set([mi,Ii,fr,As,Ml,Sl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,O=null,N=null,z=null,W=null;this._outputColorSpace=ke;let Z=0,G=0,$=null,Y=-1,tt=null,ct=new fe,bt=new fe,X=null,R=new ht(0),rt=0,Rt=e.width,Vt=e.height,lt=1,Wt=null,Se=null,qt=new fe(0,0,Rt,Vt),ce=new fe(0,0,Rt,Vt),jt=!1,nt=new An,xt=new Qr,dt=!1,Lt=!1,St=new Ht,ne=new C,Xt=new fe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Bt(){return $===null?lt:1}let F=i;function be(E,L){return e.getContext(E,L)}let de,Ee,ut,Ne,$t,te,P,w,k,st,it,ft,gt,K,j,yt,Ut,D,J,ot,pt,mt,Ct;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){let L="webgl2";if(F=be(L,E),F===null)throw be(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),kt("WebGLRenderer: "+E.message),E}function Qt(){de=new oS(F),de.init(),pt=new zg(F,de),Ee=new $M(F,de,t,pt),ut=new V1(F,de),Ee.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),N=F.createFramebuffer(),z=F.createFramebuffer(),W=F.createFramebuffer(),Ne=new uS(F),$t=new A1,te=new G1(F,de,ut,$t,Ee,pt,Ne),P=new aS(A),w=new c_(F),mt=new ZM(F,w),k=new lS(F,w,Ne,mt),st=new dS(F,k,w,mt,Ne),D=new hS(F,Ee,te),j=new KM($t),it=new w1(A,P,de,Ee,mt,j),ft=new X1(A,$t),gt=new C1,K=new U1(de),Ut=new YM(A,P,ut,st,p,l),yt=new H1(A,st,Ee),Ct=new Y1(F,Ne,Ee,ut),J=new JM(F,de,Ne),ot=new cS(F,de,Ne),Ne.programs=it.programs,A.capabilities=Ee,A.extensions=de,A.properties=$t,A.renderLists=gt,A.shadowMap=yt,A.state=ut,A.info=Ne}v!==mi&&(I=new pS(v,e.width,e.height,o,n,r));let at=new Ep(A,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E===void 0||E===lt||(lt=E,this.setSize(Rt,Vt,!1))},this.getSize=function(E){return E.set(Rt,Vt)},this.setSize=function(E,L,H=!0){if(at.isPresenting){At("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=E,Vt=L,e.width=Math.floor(E*lt),e.height=Math.floor(L*lt),H===!0&&(e.style.width=E+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(Rt*lt,Vt*lt).floor()},this.setDrawingBufferSize=function(E,L,H){Rt=E,Vt=L,lt=H,e.width=Math.floor(E*H),e.height=Math.floor(L*H),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(v===mi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){At("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,L,H,V){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,L,H,V),ut.viewport(ct.copy(qt).multiplyScalar(Bt()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,L,H,V){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,L,H,V),ut.scissor(bt.copy(ce).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){ut.setScissorTest(jt=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,H=!0){let V=0;if(E){let q=!1;if($!==null){let vt=$.texture.format;q=g.has(vt)}if(q){let vt=$.texture.type,Nt=m.has(vt),Mt=Ut.getClearColor(),wt=Ut.getClearAlpha(),Zt=Mt.r,ee=Mt.g,ve=Mt.b;Nt?(_[0]=Zt,_[1]=ee,_[2]=ve,_[3]=wt,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Zt,y[1]=ee,y[2]=ve,y[3]=wt,F.clearBufferiv(F.COLOR,0,y))}else V|=F.COLOR_BUFFER_BIT}L&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I!==null&&I.dispose(),Ut.dispose(),gt.dispose(),K.dispose(),te.dispose(),$t.dispose(),P.dispose(),st.dispose(),k.dispose(),mt.dispose(),Ct.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",fc),at.removeEventListener("sessionend",pc),sn.stop()};function ue(E){E.preventDefault(),Zr("WebGLRenderer: Context Lost."),U=!0}function Gt(){Zr("WebGLRenderer: Context Restored."),U=!1;let E=Ne.autoReset,L=yt.enabled,H=yt.autoUpdate,V=yt.needsUpdate,q=yt.type;Qt(),Ne.autoReset=E,yt.enabled=L,yt.autoUpdate=H,yt.needsUpdate=V,yt.type=q}function Et(E){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){let L=E.target;L.removeEventListener("dispose",me),Oe(L)}function Oe(E){Qe(E),$t.remove(E)}function Qe(E){let L=$t.get(E).programs;L!==void 0&&(L.forEach(function(H){it.releaseProgram(H)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,H,V,q,vt){L===null&&(L=re);let Nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=_t(E,L,H,V,q);ut.setMaterial(V,Nt);let wt=H.index,Zt=1;if(V.wireframe===!0){if(wt=k.getWireframeAttribute(H),wt===void 0)return;Zt=2}let ee=H.drawRange,ve=H.attributes.position,Tt=ee.start*Zt,se=(ee.start+ee.count)*Zt;vt!==null&&(Tt=Math.max(Tt,vt.start*Zt),se=Math.min(se,(vt.start+vt.count)*Zt)),wt!==null?(Tt=Math.max(Tt,0),se=Math.min(se,wt.count)):ve!=null&&(Tt=Math.max(Tt,0),se=Math.min(se,ve.count));let Ie=se-Tt;if(Ie<0||Ie===1/0)return;mt.setup(q,V,Mt,H,wt);let Te,De=J;if(wt!==null&&(Te=w.get(wt),De=ot,De.setIndex(Te)),q.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*Bt()),De.setMode(F.LINES)):De.setMode(F.TRIANGLES);else if(q.isLine){let vi=V.linewidth;vi===void 0&&(vi=1),ut.setLineWidth(vi*Bt()),q.isLineSegments?De.setMode(F.LINES):q.isLineLoop?De.setMode(F.LINE_LOOP):De.setMode(F.LINE_STRIP)}else q.isPoints?De.setMode(F.POINTS):q.isSprite&&De.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(de.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vi=q._multiDrawStarts,zt=q._multiDrawCounts,wi=q._multiDrawCount,we=wt?w.get(wt).bytesPerElement:1,Ps=$t.get(V).currentProgram.getUniforms();for(let xi=0;xi<wi;xi++)Ps.setValue(F,"_gl_DrawID",xi),De.render(vi[xi]/we,zt[xi])}else if(q.isInstancedMesh)De.renderInstances(Tt,Ie,q.count);else if(H.isInstancedBufferGeometry){let vi=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,zt=Math.min(H.instanceCount,vi);De.renderInstances(Tt,Ie,zt)}else De.render(Tt,Ie)};function dc(E,L,H,V){O!==null&&E.isNodeMaterial&&O.setObject(V,E),dt===!0&&j.setState(E,H,!1),E.transparent===!0&&E.side===Ve&&E.forceSinglePass===!1?(E.side=li,E.needsUpdate=!0,ns(E,L,V),E.side=ts,E.needsUpdate=!0,ns(E,L,V),E.side=Ve):ns(E,L,V)}this.compile=function(E,L,H=null){H===null&&(H=E),O!==null&&O.renderStart(E,L,H),S=K.get(H),S.init(L),T.push(S),H.traverseVisible(function(q){q.isLight&&q.layers.test(L.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==H&&E.traverseVisible(function(q){q.isLight&&q.layers.test(L.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Lt=this.localClippingEnabled,dt=j.init(this.clippingPlanes,Lt),dt===!0&&j.setGlobalState(this.clippingPlanes,L),O!==null&&yt.render(S.state.shadowsArray,H,L);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let Mt=vt[Nt];dc(Mt,H,L,q),V.add(Mt)}else dc(vt,H,L,q),V.add(vt)}),S=T.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(E,L,H=null){let V=this.compile(E,L,H);return new Promise(q=>{function vt(){if(V.forEach(function(Nt){let wt=$t.get(Nt).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Nt)}),V.size===0){q(E);return}setTimeout(vt,10)}de.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Mn=null;function xd(E){Mn&&Mn(E)}function fc(){sn.stop()}function pc(){sn.start()}let sn=new Cg;sn.setAnimationLoop(xd),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(E){Mn=E,at.setAnimationLoop(E),E===null?sn.stop():sn.start()},at.addEventListener("sessionstart",fc),at.addEventListener("sessionend",pc),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(E,L);let H=at.enabled===!0&&at.isPresenting===!0,V=I!==null&&($===null||H)&&I.begin(A,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(L),L=at.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,L,$),S=K.get(E,T.length),S.init(L),S.state.textureUnits=te.getTextureUnits(),T.push(S),St.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?xt.setFromArrayCamera(L):nt.setFromProjectionMatrix(St,Ni,L.reversedDepth),Lt=this.localClippingEnabled,dt=j.init(this.clippingPlanes,Lt),b=gt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&_r(Nt,L,-1/0,A.sortObjects)}_r(E,L,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(Wt,Se),xe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,xe&&Ut.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&j.beginShadows();let q=S.state.shadowsArray;if(yt.render(q,E,L),dt===!0&&j.endShadows(),(V&&I.hasRenderPass())===!1){let Nt=b.opaque,Mt=b.transmissive;if(S.setupLights(),L.isArrayCamera){let wt=L.cameras;if(Mt.length>0)for(let Zt=0,ee=wt.length;Zt<ee;Zt++){let ve=wt[Zt];Ha(Nt,Mt,E,ve)}xe&&Ut.render(E);for(let Zt=0,ee=wt.length;Zt<ee;Zt++){let ve=wt[Zt];yr(b,E,ve,ve.viewport)}}else Mt.length>0&&Ha(Nt,Mt,E,L),xe&&Ut.render(E),yr(b,E,L)}$!==null&&G===0&&(te.updateMultisampleRenderTarget($),te.updateRenderTargetMipmap($)),V&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,L),mt.resetDefaultState(),Y=-1,tt=null,T.pop(),T.length>0?(S=T[T.length-1],te.setTextureUnits(S.state.textureUnits),dt===!0&&j.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function _r(E,L,H,V){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Nt=L.isArrayCamera?xt:nt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){V&&Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let Mt=st.update(E),wt=E.material;wt.visible&&b.push(E,Mt,wt,H,Xt.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=L.isArrayCamera?xt:nt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let Mt=st.update(E),wt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Xt.copy(Mt.boundingSphere.center)),Xt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(wt)){let Zt=Mt.groups;for(let ee=0,ve=Zt.length;ee<ve;ee++){let Tt=Zt[ee],se=wt[Tt.materialIndex];se&&se.visible&&b.push(E,Mt,se,H,Xt.z,Tt,L)}}else wt.visible&&b.push(E,Mt,wt,H,Xt.z,null,L)}}}let vt=E.children;for(let Nt=0,Mt=vt.length;Nt<Mt;Nt++)_r(vt[Nt],L,H,V)}function yr(E,L,H,V){let{opaque:q,transmissive:vt,transparent:Nt}=E;S.setupLightsView(H),dt===!0&&j.setGlobalState(A.clippingPlanes,H),V&&ut.viewport(ct.copy(V)),q.length>0&&Rs(q,L,H),vt.length>0&&Rs(vt,L,H),Nt.length>0&&Rs(Nt,L,H),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ha(E,L,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Tt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Le(1,1,{generateMipmaps:!0,type:Tt?We:mi,minFilter:Bi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let vt=S.state.transmissionRenderTarget[V.id],Nt=V.viewport||ct;vt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Zt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(R),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),xe&&Ut.render(H);let ee=A.toneMapping;A.toneMapping=gn;let ve=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),dt===!0&&j.setGlobalState(A.clippingPlanes,V),Rs(E,H,V),te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let se=0,Ie=L.length;se<Ie;se++){let Te=L[se],{object:De,geometry:vi,material:zt,group:wi}=Te;if(zt.side===Ve&&De.layers.test(V.layers)){let we=zt.side;zt.side=li,zt.needsUpdate=!0,Cs(De,H,V,vi,zt,wi),zt.side=we,zt.needsUpdate=!0,Tt=!0}}Tt===!0&&(te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt))}A.setRenderTarget(Mt,wt,Zt),A.setClearColor(R,rt),ve!==void 0&&(V.viewport=ve),A.toneMapping=ee}function Rs(E,L,H){let V=L.isScene===!0?L.overrideMaterial:null;for(let q=0,vt=E.length;q<vt;q++){let Nt=E[q],{object:Mt,geometry:wt,group:Zt}=Nt,ee=Nt.material;ee.allowOverride===!0&&V!==null&&(ee=V),Mt.layers.test(H.layers)&&Cs(Mt,L,H,wt,ee,Zt)}}function Cs(E,L,H,V,q,vt){O!==null&&q.isNodeMaterial&&O.setObject(E,q),E.onBeforeRender(A,L,H,V,q,vt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,L,H,V,E,vt),q.transparent===!0&&q.side===Ve&&q.forceSinglePass===!1?(q.side=li,q.needsUpdate=!0,A.renderBufferDirect(H,L,V,q,E,vt),q.side=ts,q.needsUpdate=!0,A.renderBufferDirect(H,L,V,q,E,vt),q.side=Ve):A.renderBufferDirect(H,L,V,q,E,vt),E.onAfterRender(A,L,H,V,q,vt)}function Va(E){let L=0;for(let H of E)H.texture!==null&&L++;return L}function ns(E,L,H){L.isScene!==!0&&(L=re);let V=$t.get(E),q=S.state.lights,vt=S.state.shadowsArray,Nt=q.state.version,Mt=it.getParameters(E,q.state,vt,L,H,S.state.lightProbeGridArray),wt=it.getProgramCacheKey(Mt),Zt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=P.get(E.envMap||V.environment,ee),V.envMapRotation=V.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",me),Zt=new Map,V.programs=Zt,V.programVariants=new Map);let ve=Zt.get(wt);if(ve!==void 0){if(V.currentProgram===ve&&V.lightsStateVersion===Nt)return et(E,Mt),ve}else Mt.uniforms=it.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,H,Mt),E.onBeforeCompile(Mt,A),ve=it.acquireProgram(Mt,wt),Zt.set(wt,ve),V.uniforms=Mt.uniforms;let Tt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=j.uniform),et(E,Mt),V.needsLights=Jt(E),V.lightsStateVersion=Nt,V.needsLights&&(Tt.ambientLightColor.value=q.state.ambient,Tt.sunLights.value=q.state.sun,Tt.sunLightShadows.value=q.state.sunShadow,Tt.directionalLights.value=q.state.directional,Tt.directionalLightShadows.value=q.state.directionalShadow,Tt.spotLights.value=q.state.spot,Tt.spotLightShadows.value=q.state.spotShadow,Tt.rectAreaLights.value=q.state.rectArea,Tt.ltc_1.value=q.state.rectAreaLTC1,Tt.ltc_2.value=q.state.rectAreaLTC2,Tt.pointLights.value=q.state.point,Tt.pointLightShadows.value=q.state.pointShadow,Tt.hemisphereLights.value=q.state.hemi,Tt.sunShadowMatrix.value=q.state.sunShadowMatrix,Tt.sunShadowCascade.value=q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=q.state.spotLightMatrix,Tt.spotLightMap.value=q.state.spotLightMap,Tt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Va(S.state.lightProbeGridArray),V.currentProgram=ve,V.uniformsList=null,ve}function mc(E,L,H,V,q){let vt=$t.get(E),Nt=vt.currentProgram.id+","+V+","+q,Mt=vt.programVariants.get(Nt);return Mt===void 0?(Mt=ns(E,L,H),vt.programVariants.set(Nt,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=q),Mt}function B(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Ia.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function et(E,L){let H=$t.get(E);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function _t(E,L,H,V,q){L.isScene!==!0&&(L=re),te.resetTextureUnits();let vt=L.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,Mt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_e.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Zt=P.get(V.envMap||Nt,wt),ee=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ve=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!H.morphAttributes.position,se=!!H.morphAttributes.normal,Ie=!!H.morphAttributes.color,Te=gn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Te=A.toneMapping);let De=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vi=De!==void 0?De.length:0,zt=$t.get(V),wi=S.state.lights;if(dt===!0&&(Lt===!0||E!==tt)){let Ue=E===tt&&V.id===Y;j.setState(V,E,Ue)}let we=!1,Ps=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==wi.state.version||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Zt||V.fog===!0&&zt.fog!==vt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==j.numPlanes||zt.numIntersection!==j.numIntersection)||zt.vertexAlphas!==ee||zt.vertexTangents!==ve||zt.morphTargets!==Tt||zt.morphNormals!==se||zt.morphColors!==Ie||zt.morphTargetsCount!==vi||zt.numLightProbeGrids!==Va(S.state.lightProbeGridArray)?we=!0:(zt.outputColorSpace!==Mt||zt.toneMapping!==Te)&&(Ps=!0):(we=!0,zt.__version=V.version);let xi=zt.currentProgram;(we===!0||Ps===!0)&&(xi=Ps===!0?mc(V,L,q,Mt,Te):ns(V,L,q),O&&V.isNodeMaterial&&O.onUpdateProgram(V,xi,zt));let gc=!1,ss=!1,Is=!1,ye=xi.getUniforms(),ai=zt.uniforms;if(ut.useProgram(xi.program)&&(gc=!0,ss=!0,Is=!0),V.id!==Y&&(Y=V.id,ss=!0),gc||tt!==E){ut.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ye.setValue(F,"projectionMatrix",E.projectionMatrix),ye.setValue(F,"viewMatrix",E.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(F,ne.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,ss=!0,Is=!0)}if(zt.needsLights&&(wi.state.sunShadowMap.length>0&&ye.setValue(F,"sunShadowMap",wi.state.sunShadowMap,te),wi.state.directionalShadowMap.length>0&&ye.setValue(F,"directionalShadowMap",wi.state.directionalShadowMap,te),wi.state.spotShadowMap.length>0&&ye.setValue(F,"spotShadowMap",wi.state.spotShadowMap,te),wi.state.pointShadowMap.length>0&&ye.setValue(F,"pointShadowMap",wi.state.pointShadowMap,te)),q.isSkinnedMesh){ye.setOptional(F,q,"bindMatrix"),ye.setOptional(F,q,"bindMatrixInverse");let Ue=q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ye.setValue(F,"boneTexture",Ue.boneTexture,te))}q.isBatchedMesh&&(ye.setOptional(F,q,"batchingTexture"),ye.setValue(F,"batchingTexture",q._matricesTexture,te),ye.setOptional(F,q,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",q._indirectTexture,te),ye.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",q._colorsTexture,te));let rn=H.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&D.update(q,H,xi),(ss||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,ye.setValue(F,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(ai.envMapIntensity.value=L.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=J1()),ss){if(ye.setValue(F,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&Dt(ai,Is),vt&&V.fog===!0&&ft.refreshFogUniforms(ai,vt),ft.refreshMaterialUniforms(ai,V,lt,Vt,S.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ue=M,je=0;for(let Sn of S.state.lightProbeGridArray)Sn.texture!==null&&(Ue.textures[je]=Sn.texture,Ue.min[je]=Sn.boundingBox.min,Ue.max[je]=Sn.boundingBox.max,Ue.resolution[je]=Sn.resolution,Ue.intensity[je]=Sn.intensity,je++);for(let Sn in Ue)Ue[Sn].length=je;ai.probesSH.value=Ue.textures,ai.probesMin.value=Ue.min,ai.probesMax.value=Ue.max,ai.probesResolution.value=Ue.resolution,ai.probesIntensity.value=Ue.intensity}Ia.upload(F,B(zt),ai,te)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ia.upload(F,B(zt),ai,te),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(F,"center",q.center),ye.setValue(F,"modelViewMatrix",q.modelViewMatrix),ye.setValue(F,"normalMatrix",q.normalMatrix),ye.setValue(F,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Ue=V.uniformsGroups;for(let je=0,Sn=Ue.length;je<Sn;je++){let Dp=Ue[je];Ct.update(Dp,xi),Ct.bind(Dp,xi)}}return xi}function Dt(E,L){E.ambientLightColor.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function Jt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,L,H){let V=$t.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=L,$t.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let H=$t.get(E);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,H=0){$=E,Z=L,G=H;let V=null,q=!1,vt=!1;if(E){let Mt=$t.get(E);if(Mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),ct.copy(E.viewport),bt.copy(E.scissor),X=E.scissorTest,ut.viewport(ct),ut.scissor(bt),ut.setScissorTest(X),Y=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(Mt.__hasExternalTextures)te.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&$t.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let Zt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[L])?V=Zt[L][H]:V=Zt[L],q=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?V=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[H]:V=Zt,ct.copy(E.viewport),bt.copy(E.scissor),X=E.scissorTest}else ct.copy(qt).multiplyScalar(lt).round(),bt.copy(ce).multiplyScalar(lt).round(),X=jt;if(H!==0&&(V=N),ut.bindFramebuffer(F.FRAMEBUFFER,V)&&ut.drawBuffers(E,V),ut.viewport(ct),ut.scissor(bt),ut.setScissorTest(X),q){let Mt=$t.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,Mt.__webglTexture,H)}else if(vt){let Mt=L;for(let wt=0;wt<E.textures.length;wt++){let Zt=$t.get(E.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Zt.__webglTexture,H,Mt)}}else if(E!==null&&H!==0){let Mt=$t.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,H)}Y=-1};function he(E){let L=$t.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=Ee.textureFormatReadable(E.format),L.__typeReadable=Ee.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,H,V,q,vt,Nt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Zt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,wt);try{let ee=E.textures[Mt],ve=ee.format,Tt=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let se=he(ee);if(se.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-V&&H>=0&&H<=E.height-q&&F.readPixels(L,H,V,q,pt.convert(ve),pt.convert(Tt),vt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,L,H,V,q,vt,Nt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(wt=wt[Nt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(L>=0&&L<=E.width-V&&H>=0&&H<=E.height-q){let Zt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,wt);let ee=E.textures[Mt],ve=ee.format,Tt=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let se=he(ee);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ie),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(L,H,V,q,pt.convert(ve),pt.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,Zt);let Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $0(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ie),F.deleteSync(Te),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,H=0){let V=Math.pow(2,-H),q=Math.floor(E.image.width*V),vt=Math.floor(E.image.height*V),Nt=L!==null?L.x:0,Mt=L!==null?L.y:0;te.setTexture2D(E,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,Nt,Mt,q,vt),ut.unbindTexture()},this.copyTextureToTexture=function(E,L,H=null,V=null,q=0,vt=0){let Nt,Mt,wt,Zt,ee,ve,Tt,se,Ie,Te=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(H!==null)Nt=H.max.x-H.min.x,Mt=H.max.y-H.min.y,wt=H.isBox3?H.max.z-H.min.z:1,Zt=H.min.x,ee=H.min.y,ve=H.isBox3?H.min.z:0;else{let ye=Math.pow(2,-q);Nt=Math.floor(E.width*ye),Mt=Math.floor(E.height*ye),E.isDataArrayTexture?wt=Te.depth:E.isData3DTexture?wt=Math.floor(Te.depth*ye):wt=1,Zt=0,ee=0,ve=0}V!==null?(Tt=V.x,se=V.y,Ie=V.z):(Tt=0,se=0,Ie=0);let De=pt.convert(L.format),vi=pt.convert(L.type),zt;L.isData3DTexture?(te.setTexture3D(L,0),zt=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(te.setTexture2DArray(L,0),zt=F.TEXTURE_2D_ARRAY):(te.setTexture2D(L,0),zt=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let wi=ut.getParameter(F.UNPACK_ROW_LENGTH),we=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),Ps=ut.getParameter(F.UNPACK_SKIP_PIXELS),xi=ut.getParameter(F.UNPACK_SKIP_ROWS),gc=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,ee),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,ve);let ss=E.isDataArrayTexture||E.isData3DTexture,Is=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let ye=$t.get(E),ai=$t.get(L),rn=$t.get(ye.__renderTarget),Ue=$t.get(ai.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,rn.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let je=0;je<wt;je++)ss&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,q,ve+je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(L).__webglTexture,vt,Ie+je)),F.blitFramebuffer(Zt,ee,Zt+Nt,ee+Mt,Tt,se,Tt+Nt,se+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||$t.has(E)){let ye=$t.get(E),ai=$t.get(L);ut.bindFramebuffer(F.READ_FRAMEBUFFER,z),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let rn=0;rn<wt;rn++)ss?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,q,ve+rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,q),Is?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ai.__webglTexture,vt,Ie+rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ai.__webglTexture,vt),q!==0?F.blitFramebuffer(Zt,ee,Zt+Nt,ee+Mt,Tt,se,Tt+Nt,se+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):Is?F.copyTexSubImage3D(zt,vt,Tt,se,Ie+rn,Zt,ee,Nt,Mt):F.copyTexSubImage2D(zt,vt,Tt,se,Zt,ee,Nt,Mt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Is?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,vt,Tt,se,Ie,Nt,Mt,wt,De,vi,Te.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,vt,Tt,se,Ie,Te.width,Te.height,wt,De,Te.data):F.texSubImage3D(zt,vt,Tt,se,Ie,Nt,Mt,wt,De,vi,Te):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,Tt,se,Nt,Mt,De,vi,Te.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,Tt,se,Te.width,Te.height,De,Te.data):F.texSubImage2D(F.TEXTURE_2D,vt,Tt,se,Nt,Mt,De,vi,Te);ut.pixelStorei(F.UNPACK_ROW_LENGTH,wi),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Ps),ut.pixelStorei(F.UNPACK_SKIP_ROWS,xi),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,gc),vt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),ut.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){Z=0,G=0,$=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var $1="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",K1=1/48,Zh=(s,t,e={})=>new ae(Kt({vertexShader:$1,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1},e)),Jh=class{constructor(t){this.R=t;let e=t.getContext();this.pronta=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.scena=new Si,this.cam=new Xi,this.quadro=new Yt(new bi(2,2)),this.quadro.frustumCulled=!1,this.scena.add(this.quadro),this.vp=new Ht,this.vpP=new Ht,this.pos=new C,this.dir=new C,this.posP=new C,this.dirP=new C(0,0,-1),this.mondo=new C,this.mondoP=new C,this.nuova=!0,this.tempo=0,this.forza=1,this.scia=Zh(`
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
      }`,{uT:{value:null},uZ:{value:null},uInv:{value:new Ht},uPrima:{value:new Ht},uSposta:{value:new C},uPosa:{value:1},uTerraY:{value:-1e4},uSeme:{value:0},uLungo:{value:new Q},uPiani:{value:new Q}},{defines:{CAMPIONI:9}}),this.giu=Zh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uPrimo, uEsp;
      vec3 t(float x, float y){ vec3 c = min(texture2D(uT, vU + vec2(x, y) * uP).rgb, vec3(60.0)); return c; }
      vec4 m(vec3 a, vec3 b, vec3 c, vec3 d, float k){ vec3 o = (a + b + c + d) * 0.25; float w = k * mix(1.0, 1.0 / (1.0 + max(o.r, max(o.g, o.b)) * uEsp), uPrimo); return vec4(o * w, w); }
      void main(){
        vec3 a=t(-2.,2.),b=t(0.,2.),c=t(2.,2.),d=t(-2.,0.),e=t(0.,0.),f=t(2.,0.),g=t(-2.,-2.),h=t(0.,-2.),i=t(2.,-2.),j=t(-1.,1.),k=t(1.,1.),l=t(-1.,-1.),n=t(1.,-1.);
        vec4 s = m(j,k,l,n,0.5) + m(a,b,d,e,0.125) + m(b,c,e,f,0.125) + m(d,e,g,h,0.125) + m(e,f,h,i,0.125); vec3 o = s.rgb / s.a;
        float y = max(o.r, max(o.g, o.b)) * uEsp; if (uPrimo > 0.5) o *= smoothstep(1.1, 3.2, y);
        gl_FragColor = vec4(max(o, 0.0), 1.0);
      }`,{uT:{value:null},uP:{value:new Q},uPrimo:{value:0},uEsp:{value:1}}),this.su=Zh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uK;
      void main(){ vec3 c = texture2D(uT, vU).rgb * 4.0;
        c += (texture2D(uT, vU + vec2(uP.x, 0.)).rgb + texture2D(uT, vU - vec2(uP.x, 0.)).rgb + texture2D(uT, vU + vec2(0., uP.y)).rgb + texture2D(uT, vU - vec2(0., uP.y)).rgb) * 2.0;
        c += texture2D(uT, vU + uP).rgb + texture2D(uT, vU - uP).rgb + texture2D(uT, vU + uP * vec2(1., -1.)).rgb + texture2D(uT, vU + uP * vec2(-1., 1.)).rgb;
        gl_FragColor = vec4(c / 16.0 * uK, 1.0); }`,{uT:{value:null},uP:{value:new Q},uK:{value:1}},{blending:Pi,blendSrc:ii,blendDst:ii,blendEquation:In,transparent:!0}),this.stampa=Zh(`
      varying vec2 vU; uniform sampler2D uT, uB, uL; uniform vec2 uLungo; uniform vec3 uAlza, uGamma, uGuad; uniform float uSat, uAsp, uSeme, uGrana, uBagliore;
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
        vec3 t = pow(max(gl_FragColor.rgb * uGuad + uAlza * (1.0 - gl_FragColor.rgb), 0.0), 1.0 / uGamma);   // correzione colore della tratta
        gl_FragColor.rgb = clamp(mix(vec3(dot(t, vec3(0.2126, 0.7152, 0.0722))), t, uSat), 0.0, 1.0);
        float y = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114)), n = h(gl_FragCoord.xy + uSeme * 61.7) + h(gl_FragCoord.xy * 1.37 + uSeme * 17.3) - 1.0;
        gl_FragColor.rgb += n * uGrana * (0.35 + 2.6 * y * (1.0 - y));       // spezza anche le bande nel cielo
      }`,{uT:{value:null},uB:{value:null},uL:{value:null},uLungo:{value:new Q},uAlza:{value:new C},uGamma:{value:new C(1,1,1)},uGuad:{value:new C(1,1,1)},uSat:{value:1},uAsp:{value:1.78},uSeme:{value:0},uGrana:{value:.013},uBagliore:{value:.085}},{toneMapped:!0})}tinta(t){if(!t)return;let e=this.stampa.uniforms;e.uAlza.value.fromArray(t.alza),e.uGamma.value.fromArray(t.gamma),e.uGuad.value.fromArray(t.guadagna),e.uSat.value=t.satura}misura(t,e,i){if(!this.pronta)return;let n=i==="alto",r=t+"x"+e+i;if(r===this.chiave)return;this.chiave=r,this.libera(),this.w=t,this.h=e,this.nuova=!0;let a={type:We,depthBuffer:!1,minFilter:le,magFilter:le,generateMipmaps:!1},o=new Ki(t,e,Ii);o.minFilter=o.magFilter=Pe,this.A=new Le(t,e,Me(Kt({},a),{depthBuffer:!0,depthTexture:o,samples:4})),this.B=new Le(t,e,a),this.P=[];let l=t,c=e;for(let d=0;d<(n?6:5);d++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),this.P.push(new Le(l,c,a));let u=n?13:8;this.scia.defines.CAMPIONI!==u&&(this.scia.defines.CAMPIONI=u,this.scia.needsUpdate=!0)}passa(t,e){this.quadro.material=t,this.R.setRenderTarget(e),this.R.render(this.scena,this.cam)}disegna(t,e,i,n,r,a){let o=this.R,l=o.autoClear;e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.mondo.set(i,n,r),this.pos.setFromMatrixPosition(e.matrixWorld),e.getWorldDirection(this.dir),o.setRenderTarget(this.A),o.clear(),o.render(t,e);let c=this.nuova||a<=0||this.pos.distanceTo(this.posP)>6+60*a||this.dir.dot(this.dirP)<.985||this.mondo.distanceTo(this.mondoP)>400*a+2,u=this.scia.uniforms,d=this.A;o.autoClear=!1,!c&&this.forza>0&&(u.uT.value=this.A.texture,u.uZ.value=this.A.depthTexture,u.uInv.value.copy(this.vp).invert(),u.uPrima.value.copy(this.vpP),u.uSposta.value.subVectors(this.mondo,this.mondoP),u.uPosa.value=this.forza*K1/a,u.uTerraY.value=n<12?-n:-1e4,u.uSeme.value=this.tempo%64,u.uLungo.value.set(this.w,this.h),u.uPiani.value.set(e.near,e.far),this.passa(this.scia,this.B),d=this.B),this.vpP.copy(this.vp),this.posP.copy(this.pos),this.dirP.copy(this.dir),this.mondoP.copy(this.mondo),this.nuova=!1,this.tempo++;let h=this.giu.uniforms,f=this.su.uniforms,p=this.P,v=p.length;h.uEsp.value=o.toneMappingExposure;for(let m=0;m<v;m++){let _=m?p[m-1]:d;h.uT.value=_.texture,h.uP.value.set(1/_.width,1/_.height),h.uPrimo.value=m?0:1,this.passa(this.giu,p[m])}for(let m=v-1;m>0;m--)f.uT.value=p[m].texture,f.uP.value.set(1/p[m].width,1/p[m].height),f.uK.value=.9,this.passa(this.su,p[m-1]);let g=this.stampa.uniforms;g.uT.value=d.texture,g.uB.value=p[0].texture,g.uL.value=p[3].texture,g.uLungo.value.set(this.w,this.h),g.uAsp.value=this.w/this.h,g.uSeme.value=this.tempo%97,this.passa(this.stampa,null),o.autoClear=l}libera(){for(let t of[this.A,this.B,...this.P||[]])t&&(t.depthTexture&&t.depthTexture.dispose(),t.dispose());this.A=this.B=null,this.P=[]}elimina(){this.libera();for(let t of[this.scia,this.giu,this.su,this.stampa])t.dispose();this.quadro.geometry.dispose()}};var en=[{nome:"mattino",bagnato:.22,tinta:{alza:[0,.002,.002],gamma:[1,1,1.01],guadagna:[1.02,1.01,1],satura:1.06},sole:[27,-118],forza:20,torbido:.9,esposizione:.3,pulito:.88,tinte:[[.9,.97,1.16],[.86,.96,1.2],[.96,1,1.06]],terra:"bari",parte:[.86,.5],rotta:290,scalo:[.385,.352,72,50],base:0,mare:[.004,.03,.052],neb:[22e-6,28e-6,36e-6],cirri:.55,nubi:{n:.8,coperta:.33,tinta:1,spes:950,vuoto:3200},chiuso:[1,0,0,0],mareNubi:0},{nome:"pomeriggio",bagnato:.1,tinta:{alza:[.004,.002,0],gamma:[1.01,1,.98],guadagna:[1.03,1,.96],satura:1.04},sole:[30,-40],forza:20,torbido:1.5,esposizione:.31,pulito:.8,tinte:[[.95,.98,1.14],[.87,.96,1.2],[.96,1,1.07]],terra:"foggia",parte:[.7,.6],rotta:299,base:0,mare:[.005,.038,.058],neb:[26e-6,32e-6,42e-6],cirri:.3,nubi:{n:.8,coperta:.33,tinta:1,spes:1e3,vuoto:2800},chiuso:[0,1,0,.2],mareNubi:0},{nome:"tramonto",bagnato:.2,tinta:{alza:[.002,.001,.003],gamma:[1,1,1],guadagna:[1.03,1,.95],satura:1.05},sole:[9,38],forza:20,torbido:1.1,esposizione:.58,opposto:.8,tinte:[[1.18,.84,.66],[1.02,.92,.9],[.52,.86,1.24]],terra:"gransasso",parte:[.94,.74],rotta:305,base:600,mare:[.005,.022,.04],neb:[11e-6,15e-6,21e-6],cirri:.9,nubi:{n:.9,coperta:.34,tinta:1,misura:.7,vuoto:1800,spes:1e3},mareNubi:0,condensa:1},{nome:"temporale",bagnato:1,tinta:{alza:[0,.003,.008],gamma:[.97,1,1.04],guadagna:[.97,1,1.04],satura:.92},sole:[34,-104],forza:.55,torbido:3,esposizione:2.3,notte:1,terra:"romagna",parte:[.76,.6],rotta:314,base:0,mare:[.002,.005,.009],neb:[42e-6,44e-6,48e-6],cirri:.5,nubi:{n:1,coperta:.75,tinta:.5},mareNubi:0,pioggia:1,chiuso:[1,0,0,-1.869]},{nome:"alba",bagnato:.36,tinta:{alza:[.004,.003,.005],gamma:[1.02,1,1.01],guadagna:[1.03,1,.99],satura:1.02},sole:[8,34],forza:20,torbido:1.3,esposizione:.56,opposto:.8,tinte:[[1.22,.84,.74],[1.02,.95,.98],[.74,.97,1.2]],terra:"milano",parte:[.57,.93],rotta:346,scalo:[.545,.735,348,225],chiuso:[0,0,1,0],base:200,mare:[.006,.022,.034],cime:1,neb:[15e-6,19e-6,25e-6],cirri:1,nubi:{n:.35,coperta:.3,tinta:1,vuoto:3600,spes:800},mareNubi:0}];var zi=96,yn=64,Fa=636e4,Kh=644e4,$h=[5802e-9,13558e-9,331e-7],Vg=[65e-8,1881e-9,85e-9],oc=40,is=64;function Q1(s){let t=new Float32Array(oc*is*3);for(let e=0;e<oc;e++)for(let i=0;i<is;i++){let n=50+79e3*Math.pow(e/(oc-1),2),r=-.18+1.18*i/(is-1),a=Fa+n,o=a*a*(r*r-1)+Kh*Kh,l=-a*r+Math.sqrt(Math.max(0,o)),c=40,u=(e*is+i)*3;if(r<0&&a*a*(r*r-1)+Fa*Fa>0){t[u]=t[u+1]=t[u+2]=0;continue}let d=0,h=0,f=0;for(let v=0;v<c;v++){let g=l*(v+.5)/c,m=Math.sqrt(a*a+g*g+2*a*g*r)-Fa;d+=Math.exp(-m/8e3),h+=Math.exp(-m/1200),f+=Math.max(0,1-Math.abs(m-25e3)/15e3)}let p=l/c;for(let v=0;v<3;v++)t[u+v]=Math.exp(-(d*$h[v]+h*444e-8*s+f*Vg[v])*p)}return t}function Ua(s,t,e,i){let n=Math.sqrt(Math.min(1,Math.max(0,(t-50)/79e3)))*(oc-1),r=Math.min(1,Math.max(0,(e+.18)/1.18))*(is-1),a=Math.min(oc-2,n|0),o=Math.min(is-2,r|0),l=n-a,c=r-o,u=(a*is+o)*3+i;return(s[u]*(1-c)+s[u+3]*c)*(1-l)+(s[u+is*3]*(1-c)+s[u+is*3+3]*c)*l}var j1=[[.78,1.02,1.38],[.56,1.05,1.8],[.33,1.02,2.75]],tb=[[1.13,.985,.9],[.8,1.02,1.38],[.42,1.02,2.4]];function Gg(s){let[t,e]=[s.sole[0]*Math.PI/180,s.sole[1]*Math.PI/180],i=new C(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),n=Q1(s.torbido),r=4e-6*s.torbido,a=.78,o=new Float32Array(zi*yn*3),l=1500,c=Math.sin(t),u=Math.cos(t),d=s.notte||0;for(let m=0;m<yn;m++){let _=Math.pow(m/(yn-1),2)*Math.PI/2,y=Math.sin(Math.max(_,5e-4)),M=Math.cos(_),b=Fa+l,S=-b*y+Math.sqrt(b*b*(y*y-1)+Kh*Kh);for(let x=0;x<zi;x++){let T=y*c+M*u*Math.cos(x/(zi-1)*Math.PI),I=.0597*(1+T*T),A=a*a,U=.1194*(1-A)*(1+T*T)/((2+A)*Math.pow(1+A-2*a*T,1.5)),O=(m*zi+x)*3,N=26,z=0,W=0,Z=0,G=0;for(let $=0;$<N;$++){let Y=($+1)/N,tt=S*Y*Y,ct=tt-G,bt=G+ct*.5;G=tt;let X=Math.sqrt(b*b+bt*bt+2*b*bt*y),R=X-Fa,rt=Math.exp(-R/8e3)*ct,Rt=Math.exp(-R/1200)*ct;z+=rt,W+=Rt,Z+=Math.max(0,1-Math.abs(R-25e3)/15e3)*ct;let Vt=(b*c+bt*T)/X;for(let lt=0;lt<3;lt++){let Wt=Math.exp(-(z*$h[lt]+W*r*1.11+Z*Vg[lt])),Se=Ua(n,R,Vt,lt);o[O+lt]+=s.forza*Wt*(Se*(rt*$h[lt]*I+Rt*r*U)+.03*(.35*Ua(n,3e3,Math.max(.03,c+.02),lt)+.65*Ua(n,22e3,Math.max(.06,c+.07),lt))*(rt*$h[lt]+Rt*r)*(.35+.65*Math.min(1,c*3+.25)))}}if(s.tinte){let[$,Y,tt]=s.tinte,ct=Math.min(1,_/.55),bt=.5+.5*Math.cos(x/(zi-1)*Math.PI),X=bt*bt;for(let R=0;R<3;R++){let rt=Y[R]+($[R]-Y[R])*X;o[O+R]*=rt+(tt[R]-rt)*Math.sqrt(ct)}}if(s.pulito||s.opposto){let $=o[O]*.2126+o[O+1]*.7152+o[O+2]*.0722,Y=Math.min(1,_/.26),tt=Math.min(1,Math.max(0,(_-.26)/.9)),ct=.5-.5*Math.cos(x/(zi-1)*Math.PI),bt=s.pulito||s.opposto*Math.min(1,ct*1.6),X=s.pulito?j1:tb;for(let R=0;R<3;R++){let rt=tt>0?X[1][R]+(X[2][R]-X[1][R])*tt:X[0][R]+(X[1][R]-X[0][R])*Y*(2-Y);o[O+R]+=($*(1.16-.16*Y)*rt-o[O+R])*bt}}if(d){let $=Math.exp(-_*5)*.01+.0035;o[O]=o[O]*.55+$*.8,o[O+1]=o[O+1]*.6+$*.84,o[O+2]=o[O+2]*.7+$*1.16}}}let h=new Uint16Array(zi*yn*4);for(let m=0;m<zi*yn;m++){for(let _=0;_<3;_++)h[m*4+_]=Es.toHalfFloat(o[m*3+_]);h[m*4+3]=15360}let f=new $e(h,zi,yn,di,We);f.minFilter=f.magFilter=le,f.needsUpdate=!0;let p=new ht(Ua(n,2e3,c,0),Ua(n,2e3,c,1),Ua(n,2e3,c,2)).multiplyScalar(s.forza),v=new ht(0,0,0),g=0;for(let m=0;m<yn-1;m++)for(let _=0;_<zi;_++){let y=Math.pow((m+.5)/(yn-1),2)*Math.PI/2,M=Math.sin(y)*Math.cos(y)*(m+.5),b=(m*zi+_)*3;v.r+=o[b]*M,v.g+=o[b+1]*M,v.b+=o[b+2]*M,g+=M}return v.multiplyScalar(1/g),{lut:f,sole:i,coloreSole:p,ambiente:v}}var Ye=`
uniform sampler2D uLut; uniform vec3 uSole; uniform vec2 uSoleH; uniform vec3 uColSole; uniform vec3 uAmb; uniform vec3 uNeb; uniform vec3 uLampo;
vec3 cieloDir(vec3 d){
  float el = asin(clamp(d.y, 0.0, 1.0));
  float c = clamp(dot(normalize(d.xz + vec2(1e-5)), uSoleH), -1.0, 1.0);
  vec2 uv = vec2(acos(c) * 0.3183099, sqrt(el * 0.6366198));
  return texture2D(uLut, uv * vec2(${((zi-1)/zi).toFixed(6)}, ${((yn-1)/yn).toFixed(6)}) + vec2(${(.5/zi).toFixed(6)}, ${(.5/yn).toFixed(6)})).rgb;
}
vec3 conAria(vec3 col, vec3 dir, float dist){
  vec3 t = exp(-uNeb * dist);
  return col * t + (cieloDir(vec3(dir.x, max(dir.y, 0.012), dir.z)) + uLampo * 0.16) * (1.0 - t);
}`;function kg(s,t){let e=new Ft;e.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new ae({uniforms:Me(Kt({},s),{uCirri:{value:.5},uRumori:t.rumori,uStelle:{value:0},uScorri:s.uScorri}),vertexShader:`varying vec3 vDir;
      void main(){ vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
        vDir = transpose(mat3(viewMatrix)) * (v.xyz / v.w); gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:Ye+`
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
        col += uColSole * (smoothstep(0.99982, 0.99999, cs) * 22.0 + pow(max(cs, 0.0), 1800.0) * 1.3 + pow(max(cs, 0.0), 160.0) * 0.05);
        col += uLampo * (0.16 + (0.14 + 0.60 * ci) * smoothstep(0.0, 0.5, y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
      }`,depthWrite:!1,depthTest:!0}),n=new Yt(e,i);return n.frustumCulled=!1,n.renderOrder=5,n}function gi(s,t,e,i=255,n=!1){let r=new $e(new Uint8Array([s,t,e,i]),1,1);return n&&(r.colorSpace=ke),r.needsUpdate=!0,r}async function lc(s,{ridotta:t=!1,srgb:e=!1,ripeti:i=!0,aniso:n=1,mip:r=!0}={}){let a,o={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{a=await createImageBitmap(s,o)}catch(c){a=await new Promise((u,d)=>{let h=new Image,f=URL.createObjectURL(s);h.onload=()=>{URL.revokeObjectURL(f),u(h)},h.onerror=()=>{URL.revokeObjectURL(f),d(new Error("immagine non valida"))},h.src=f})}if(t&&Math.max(a.width,a.height)>1024){let c=Math.round(a.width/2),u=Math.round(a.height/2),d=null;try{d=await createImageBitmap(a,Me(Kt({},o),{resizeWidth:c,resizeHeight:u,resizeQuality:"medium"})),d.width!==c&&(d=null)}catch(h){d=null}d||(d=document.createElement("canvas"),d.width=c,d.height=u,d.getContext("2d").drawImage(a,0,0,c,u)),a.close&&a.close(),a=d}let l=new Fe(a);return l.flipY=!1,l.premultiplyAlpha=!1,l.wrapS=l.wrapT=i==="specchio"?qn:i?Ji:ci,l.minFilter=r?Bi:le,l.generateMipmaps=r,l.anisotropy=n,e&&(l.colorSpace=ke),l.needsUpdate=!0,l.onUpdate=()=>{a.close&&a.close(),l.onUpdate=null},l}var Qh=class{constructor(t){this.base=t,this.blob=new Map,this.vivo=!0}async scarica(t){if(!this.blob.has(t)){let e=fetch(this.base+t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.blob()});e.catch(()=>this.blob.delete(t)),this.blob.set(t,e)}return this.blob.get(t)}async quota(t,e,i){let n=await lc(await this.scarica(t),{ripeti:"specchio",mip:!1}),r=n.image,a=r.width,o=r.height,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0),r.close&&r.close();let u=c.getImageData(0,0,a,o).data,d=new Uint16Array(a*o);for(let f=0;f<d.length;f++)d[f]=Es.toHalfFloat((e+(i-e)*(u[f*4]*256+u[f*4+1])/65535)/1e3);let h=new $e(d,a,o,pr,We);return h.minFilter=h.magFilter=le,h.wrapS=h.wrapT=qn,h.needsUpdate=!0,h}async in(t,e,i){try{let n=await lc(await this.scarica(e),i);if(!this.vivo)return n.dispose(),!1;let r=t.value;return t.value=n,r&&r.dispose&&r.dispose(),!0}catch(n){return console.warn("scena: manca",e,n.message),!1}}};function vr(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let d=s[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<s.length;++h){let f=s[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Wg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);let p=Wg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Wg(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ei:u.gpuType;if(n===-1&&(n=d),n!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ot(a,e,i),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let v=u.getComponent(h,p);o.setComponent(h+d,p,v)}}else a.set(u.array,l);l+=u.count*e}return n!==void 0&&(o.gpuType=n),o}var eb=new Float64Array(1),Ib=new Int32Array(eb.buffer);var Xg=`
uniform sampler2D uSpec; uniform mat4 uSpecM; uniform float uSpecK, uBagnato;
vec4 specchio(vec3 p, vec2 storto, float sfoca){
  if (uSpecK < 0.01) return vec4(0.0);
  vec4 q = uSpecM * vec4(p, 1.0); vec2 u = q.xy / q.w + storto; vec4 c = texture2D(uSpec, u) * 0.28;
  c += (texture2D(uSpec, u + vec2(0.25, 1.0) * sfoca) + texture2D(uSpec, u - vec2(0.25, 1.0) * sfoca)) * 0.20 + (texture2D(uSpec, u + vec2(-0.4, 2.2) * sfoca) + texture2D(uSpec, u - vec2(-0.4, 2.2) * sfoca)) * 0.16;
  return c * uSpecK;
}`,qg=1,jh=class{constructor(t){this.u=t,this.cam=new Be,this.cam.layers.set(qg),this.cam.matrixAutoUpdate=!1,this.rt=null,this.piano=new Di,this.cl=new fe,this.q=new fe,this.v=new C,this.m=new C,this.su=new C,this.N=new C(0,1,0),this.meta=new Ht().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}misura(t,e,i){let n=Math.max(32,Math.round(t*i)),r=Math.max(18,Math.round(e*i));if(!i){this.distruggi();return}this.rt?this.rt.setSize(n,r):(this.rt=new Le(n,r,{type:We,minFilter:le,magFilter:le}),this.u.uSpec.value=this.rt.texture)}includi(t){t.traverse(this.segna)}segna(t){t.layers.enable(qg)}disegna(t,e,i,n,r){if(this.u.uSpecK.value=this.rt?r:0,!this.rt||r<.01)return;let a=this.cam,o=i.matrixWorld.elements;a.position.set(i.position.x,2*n-i.position.y,i.position.z),this.m.set(a.position.x-o[8],a.position.y+o[9],a.position.z-o[10]),this.su.set(o[4],-o[5],o[6]),a.up.copy(this.su),a.lookAt(this.m),a.updateMatrix(),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.projectionMatrix.copy(i.projectionMatrix),this.u.uSpecM.value.copy(this.meta).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.piano.setFromNormalAndCoplanarPoint(this.N,this.v.set(0,n-.02,0)).applyMatrix4(a.matrixWorldInverse);let l=this.piano,c=this.cl.set(l.normal.x,l.normal.y,l.normal.z,l.constant),u=a.projectionMatrix.elements,d=this.q;d.set((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]),c.multiplyScalar(2/c.dot(d)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let h=t.getRenderTarget(),f=t.shadowMap.autoUpdate,p=t.getClearAlpha();t.shadowMap.autoUpdate=!1,this.u.uSpecK.value=0,t.setRenderTarget(this.rt),t.setClearAlpha(0),t.clear(),t.render(e,a),t.setRenderTarget(h),t.setClearAlpha(p),t.shadowMap.autoUpdate=f,this.u.uSpecK.value=r}distruggi(){this.rt&&(this.rt.dispose(),this.rt=null),this.u.uSpecK.value=0}};var xr=2600,Oa=46;function ib(){let s=document.createElement("canvas");s.width=512,s.height=2048;let t=s.getContext("2d"),e=512,i=2048,n=i/xr,r=e/Oa;t.fillStyle="#000",t.fillRect(0,0,e,i),t.globalCompositeOperation="lighter";for(let o=0;o<240;o++){let l=Math.random()<.5?-1:1;t.fillStyle="rgba(0,255,0,.10)",t.fillRect(e/2+l*(3.8+(Math.random()-.5)*2.2)*r,i-(200+Math.random()*520)*n,3+Math.random()*7,(30+Math.random()*150)*n)}for(let o=0;o<70;o++)t.fillStyle=`rgba(0,0,255,${.15+Math.random()*.4})`,t.fillRect(Math.random()*e,Math.random()*i,20+Math.random()*120,4+Math.random()*30);t.fillStyle="rgb(240,0,0)",t.fillRect(8,0,9,i),t.fillRect(e-17,0,9,i);for(let o=0;o<12;o++){let l=(o<6?-1:1)*(2.6+o%6*3.1);t.fillRect(e/2+l*r-9,i-46*n,18,36*n)}for(let o=120;o<xr-60;o+=60)t.fillRect(e/2-4.5,i-o*n,9,32*n);for(let o of[-1,1]){t.fillRect(e/2+o*9*r-32,i-345*n,64,45*n);for(let[l,c]of[[190,3],[490,2],[640,1]])for(let u=0;u<c;u++)t.fillRect(e/2+o*(8+u*3)*r-8,i-l*n,16,24*n)}let a=new Jn(s);return a.anisotropy=8,a}function nb(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d"),e=(n,r)=>{let a=Math.sin(n*127.1+r*311.7)*43758.5453;return a-Math.floor(a)};for(let n=0;n<520;n++){let r=e(n,1)*1024,a=60+e(n,2)*110,o=60+e(n,3)*60,l=e(n,4)<.25,c=26+e(n,5)*34;for(let u=0;u<26;u++){let d=e(n,u+9),h=e(n,u+40),f=250-a*(.18+.82*h),p=l?9:12+14*(1-Math.abs(h-.6)),v=r+(d-.5)*(l?16:o),g=c*(.55+.75*h);t.fillStyle=`rgba(${g*.95|0},${g*1.15|0},${g*.62|0},.9)`,t.beginPath(),t.arc((v%1024+1024)%1024,f,p*(.4+.6*d),0,7),t.fill()}}t.fillStyle="#232a18",t.fillRect(0,226,1024,30),t.fillStyle="#c9c6bd",t.fillRect(0,330,620,180),t.fillStyle="#9a978f",t.fillRect(0,330,620,14),t.fillStyle="#26333b",t.fillRect(0,366,620,62),t.fillRect(0,448,620,46);for(let n=0;n<62;n++){let r=50+e(n,7)*70;t.fillStyle=`rgb(${r*.75|0},${r|0},${r*1.15|0})`,t.fillRect(n*10+1,368,8,58),e(n,8)>.35&&t.fillRect(n*10+1,450,8,42)}t.fillStyle="rgba(60,50,40,.16)";for(let n=0;n<90;n++)t.fillRect(e(n,3)*620,344,2+e(n,4)*5,20+e(n,5)*150);t.fillStyle="#8f979b",t.fillRect(640,330,230,180);for(let n=0;n<46;n++)t.fillStyle=n%2?"#838b8f":"#979fa3",t.fillRect(640+n*5,330,5,180);t.fillStyle="#3b454a",t.fillRect(668,390,174,120),t.fillStyle="#4b575d";for(let n=0;n<6;n++)t.fillRect(670+n*29,392,26,118);t.fillStyle="#d2cfc6",t.fillRect(890,400,60,110),t.fillStyle="#b5b2a9",t.fillRect(930,400,20,110),t.fillStyle="#1f2d36",t.fillRect(880,340,100,46),t.fillStyle="#56717f",t.fillRect(884,346,92,22),t.fillStyle="#c94a2c",t.fillRect(880,386,100,8);let i=new Jn(s);return i.colorSpace=ke,i.flipY=!1,i.anisotropy=4,i.wrapS=Ji,i}var Tp=Xg+`
uniform sampler2D uSagoma; uniform mat4 uSagomaM; uniform float uSagomaK, uSagomaR;
// ombra dell'aereo a terra: x = sole coperto (nitida), y = cielo coperto (larga e morbida)
vec2 ombraAereo(vec3 p){
  if (uSagomaK < 0.01) return vec2(0.0);
  vec2 u = (uSagomaM * vec4(p, 1.0)).xy * 0.5 + 0.5; float f = 0.0, e = uSagomaR / 512.0;                // pi\xF9 alto \xE8 l'aereo, pi\xF9 larga la penombra
  if (u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0) f = (texture2D(uSagoma, u + vec2(e, 0.3 * e)).r + texture2D(uSagoma, u - vec2(e, 0.3 * e)).r + texture2D(uSagoma, u + vec2(-0.3 * e, e)).r + texture2D(uSagoma, u + vec2(0.3 * e, -e)).r) * 0.17 + (texture2D(uSagoma, u + e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u - e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u + e * vec2(-1.2, 2.0)).r + texture2D(uSagoma, u + e * vec2(1.2, -2.0)).r) * 0.08;
  vec2 q = p.xz / vec2(4.0, 21.0), r = (p.xz - vec2(0.0, 1.5)) / vec2(17.0, 5.5);
  return vec2(f, max(exp(-dot(q, q) * 1.6), 0.65 * exp(-dot(r, r) * 1.6)) * 0.72) * uSagomaK;
}`,td=class{constructor(t,e,i){this.gruppo=new hi,this.gruppo.visible=!1,this.x=0,this.z=0;let n=new bi(Oa,xr,1,40);n.rotateX(-Math.PI/2),n.translate(0,0,-xr/2);let r=new bi(190,26);r.rotateX(-Math.PI/2),r.translate(118,-.03,-620);let a=new bi(190,26);a.rotateX(-Math.PI/2),a.translate(118,-.03,-1500);let o=new bi(90,1250);o.rotateX(-Math.PI/2),o.translate(250,-.04,-1060);for(let b of[r,a,o]){let S=b.attributes.uv;for(let x=0;x<S.count;x++)S.setXY(x,.24,.997)}this.mat=new ae({uniforms:Me(Kt(Kt({},t),i),{uMappa:{value:ib()},uRumori:e.rumori,uScorri:t.uScorri}),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Ye+Tp+`uniform sampler2D uMappa, uRumori; uniform vec2 uScorri; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 m = vP.xz + uScorri; vec3 s = texture2D(uMappa, vU).rgb;
          float largo = texture2D(uRumori, m / 130.0).b, medio = texture2D(uRumori, m / 17.0).b, gr = mix(texture2D(uRumori, m / 1.9).b, 0.5, smoothstep(25.0, 160.0, d)), scia = texture2D(uRumori, vec2(m.x / 9.0, m.y / 520.0)).b;
          float gomma = s.g * (0.6 + 0.8 * scia), usura = smoothstep(0.30, 0.62, medio * 0.5 + gr * 0.5 + 0.12);
          vec3 a = vec3(0.115, 0.113, 0.110) * (0.62 + 0.45 * largo + 0.35 * medio + 0.7 * (gr - 0.5)); a = mix(a, a * 0.55, s.b * 0.6); a = mix(a, vec3(0.018), clamp(gomma, 0.0, 0.85));
          vec2 gi = abs(fract(m / vec2(7.7, 15.0)) - 0.5); float fug = smoothstep(0.4965, 0.4995, max(gi.x, gi.y)) * smoothstep(220.0, 40.0, d); a *= 1.0 - 0.55 * fug;
          a = mix(a, vec3(0.62, 0.61, 0.57) * (0.75 + 0.3 * medio), s.r * usura * (1.0 - 0.6 * clamp(gomma, 0.0, 1.0)));
          float um = clamp(smoothstep(0.66 - uBagnato * 0.42, 0.92 - uBagnato * 0.62, largo * 0.65 + medio * 0.35) * min(1.0, uBagnato * 2.0), 0.0, 1.0); a *= 1.0 - 0.45 * um;   // velo d'acqua e pozzanghere
          float piazzale = step(0.9965, vU.y) * step(abs(vU.x - 0.24), 0.001); um *= 1.0 - 0.8 * piazzale;
          vec2 om = ombraAereo(vP); float sole = max(uSole.y, 0.0) * (1.0 - om.x);
          vec3 N = normalize(vec3((gr - 0.5) * 0.25, 1.0, (medio - 0.5) * 0.16)), H = normalize(uSole - V); float F = 0.03 + 0.55 * pow(1.0 - max(-V.y, 0.0), 5.0);
          vec3 c = a * (uColSole * sole * 0.3183 + uAmb * (1.0 - om.y) + uLampo * 0.3) + F * (0.25 + 0.30 * (1.0 - medio)) * cieloDir(reflect(V, N)) * (1.0 - om.y * 0.7) * (1.0 - 0.75 * piazzale) + uColSole * (1.0 - om.x) * pow(max(dot(N, H), 0.0), 60.0) * 0.045 * (0.4 + F * 4.0);
          if (um > 0.01) { vec2 st = (vec2(gr, medio) - 0.5) * (1.3 - um) ; vec3 Nb = normalize(vec3(st.x * 0.10, 1.0, st.y * 0.10)); float Fb = 0.02 + 0.98 * pow(1.0 - max(-dot(Nb, V), 0.0), 5.0);
            vec4 r = specchio(vP, st * 0.012, 0.0035); c = mix(c, cieloDir(reflect(V, Nb)) * (1.0 - r.a) + r.rgb, um * Fb * 0.72); }
          gl_FragColor = vec4(conAria(c, V, d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let l=new Yt(vr([n,r,a,o]),this.mat);l.renderOrder=4,l.frustumCulled=!1,this.gruppo.add(l);let c=[],u=[],d=(b,S,x,T,I,A=1,U=.45)=>{c.push(b,U,S),u.push(x*A,T*A,I*A)};for(let b=0;b<=xr;b+=60)for(let S of[-1,1])d(S*(Oa/2+1.5),-b,1,.86,.6);for(let b=30;b<=xr;b+=45)d(0,-b,1,.97,.9,.4,.05);for(let b=-Oa/2;b<=Oa/2;b+=3)d(b,2,.12,1,.45,1.1),d(b,-xr,1,.08,.05);for(let b=40;b<=900;b+=30)for(let S of b%300===0?[-12,-9,-6,-3,0,3,6,9,12]:[-2,0,2])d(S,b,1,.95,.85,1.3,1);for(let b=0;b<4;b++)d(-Oa/2-16-b*9,-310,1,b<2?.95:.08,b<2?.85:.05,2.2,.8);for(let b=-60;b>-1500;b-=50)d(205,b,.15,.35,1,.8);let h=new Ft;h.setAttribute("position",new Ot(new Float32Array(c),3)),h.setAttribute("color",new Ot(new Float32Array(u),3)),this.uL={uForza:{value:3},uAlt:{value:720}},this.luci=new Ks(h,new ae({uniforms:Me(Kt({},this.uL),{uTempo:t.uTempo}),transparent:!0,depthWrite:!1,blending:Pi,blendSrc:ii,blendDst:ii,vertexShader:`attribute vec3 color; uniform float uAlt, uTempo; varying vec3 vC; void main(){ vec4 v = viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v;
        float d = -v.z, px = uAlt * projectionMatrix[1][1] * 0.5 / d; gl_PointSize = clamp(px * 0.9, 2.0, uAlt * 0.020); vC = color * clamp(1.0 - d / 7000.0, 0.2, 1.0);
        if (position.z > 30.0) { float q = fract(uTempo * 1.6 + position.z / 900.0); vC *= 0.7 + 2.0 * step(0.94, q); } }`,fragmentShader:`uniform float uForza; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * uForza * (exp(-r * r * 9.0) * 1.3 + 0.06 * max(0.0, 1.0 - r)), 0.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.luci.renderOrder=11,this.luci.frustumCulled=!1,this.gruppo.add(this.luci);let f=[],p=[],v=[],g=(b,S,x,T,I,A,U,O,N,z,W)=>{f.push(b,I,S,x,I,T,x,A,T,b,I,S,x,A,T,b,A,S),p.push(U,z,N,z,N,O,U,z,N,O,U,O);for(let Z=0;Z<6;Z++)v.push(W)},m=(b,S,x,T,I,A,U,O,N)=>{g(b,S+x/2,b,S-x/2,0,I,A,U,O,N,1),g(b,S+x/2,b+T,S+x/2,0,I,A,U,A+(O-A)*.25,N,.6),g(b,S-x/2,b+T,S-x/2,0,I,A,U,A+(O-A)*.25,N,.6)};m(330,-980,210,60,21,0,.645,.605,.995),m(330,-1290,75,70,19,.625,.645,.85,.995),m(330,-1385,75,70,19,.625,.645,.85,.995),m(345,-800,9,9,30,.87,.79,.93,.995),g(341,-793,341,-807,30,37,.86,.664,.957,.77,1);let _=b=>{let S=Math.sin(b*91.7+4.1)*43758.5453;return S-Math.floor(S)},y=0;for(let b=0;b<26;b++){let S=b%2?-1:1,x=S*(S>0?620+_(b)*700:330+_(b)*900),T=700-b*170-_(b+50)*120,I=40+_(b+80)*110,A=70+_(b+110)*190,U=Math.round(26+I*A/700);for(let O=0;O<U;O++){y++;let N=_(y)*6.283,z=Math.sqrt(_(y+.3)),W=x+Math.cos(N)*z*I,Z=T+Math.sin(N)*z*A,G=_(y+.6)*3.1416,$=9+_(y+.8)*9,Y=_(y+.9)*4,tt=9+_(y+.2)*9;g(W-Math.cos(G)*$,Z-Math.sin(G)*$,W+Math.cos(G)*$,Z+Math.sin(G)*$,-1,tt,Y,.02,Y+.3,.5,.65+.5*_(y+.5))}}let M=new Ft;M.setAttribute("position",new Pt(f,3)),M.setAttribute("uv",new Pt(p,2)),M.setAttribute("aL",new Pt(v,1)),this.quinte=new Yt(M,new ae({uniforms:Me(Kt({},t),{uMappa:{value:nb()}}),side:Ve,vertexShader:"attribute float aL; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vU = uv; vL = aL; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Ye+`uniform sampler2D uMappa; varying vec2 vU; varying vec3 vP; varying float vL; void main(){ vec4 t = texture2D(uMappa, vU); if (t.a < 0.5) discard; vec3 V = vP - cameraPosition; float d = length(V);
        vec3 c = t.rgb * (uColSole * 0.3183 * (0.35 + 0.35 * max(-uSole.x, 0.0) + 0.2 * uSole.y) * vL + uAmb * 0.75); gl_FragColor = vec4(conAria(c, V / d, d * 1.4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.quinte.frustumCulled=!1,this.gruppo.add(this.quinte)}posa(t,e){this.x=t,this.z=e}aggiorna(t,e,i,n,r){this.gruppo.visible&&(this.gruppo.position.set(this.x-e.x,-i+.06,this.z-e.y),this.uL.uAlt.value=r)}distruggi(){this.gruppo.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms.uMappa&&t.material.uniforms.uMappa.value.dispose(),t.material.dispose())})}},sb=(s,t)=>new ae({uniforms:Me(Kt({},s),{uRumori:t.rumori}),vertexColors:!0,side:Ve,vertexShader:"varying vec3 vC, vP, vN, vL; void main(){ vC = color; vL = position; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Ye+`uniform sampler2D uRumori; varying vec3 vC, vP, vN, vL; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
    float l = dot(N, uSole), tr = max(-l, 0.0) * 0.28; vec2 tq = vec2(atan(vL.z, vL.x) * 1.6, vL.y * 0.11); float tr1 = texture2D(uRumori, tq).b, tr2 = texture2D(uRumori, tq * 5.3).b, rete = smoothstep(0.47, 0.5, abs(fract(vL.y * 0.55) - 0.5)); N = normalize(N + vec3(tr1 - 0.5, tr2 - 0.5, 0.5 - tr1) * 0.28); l = dot(N, uSole);   // tela: pieghe, trama, cuciture
    vec3 c = vC * (0.72 + 0.36 * tr1 + 0.20 * tr2) * (1.0 - 0.25 * rete) * (uColSole * (max(l, 0.0) + tr) * 0.3183 + uAmb * (0.62 + 0.38 * N.y) + uLampo * 0.3);
    gl_FragColor = vec4(conAria(c, V, d * 1.5), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});function Yg(s,t,e,i,n=6){let r=t*n,a=s.length-1,o=[],l=[],c=[],u=new ht;for(let h=0;h<=a;h++)for(let f=0;f<=r;f++){let p=f/r*Math.PI*2,v=f%n/n,g=1+e*(Math.sin(v*Math.PI)-.6),[m,_]=s[h];o.push(Math.cos(p)*m*g,_,Math.sin(p)*m*g),i(u,Math.min(t-1,f/n|0),h/a);let y=v===0?.55:1;l.push(u.r*y,u.g*y,u.b*y)}for(let h=0;h<a;h++)for(let f=0;f<r;f++){let p=h*(r+1)+f;c.push(p,p+r+1,p+1,p+1,p+r+1,p+r+2)}let d=new Ft;return d.setAttribute("position",new Pt(o,3)),d.setAttribute("color",new Pt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function cc(s,t,e,i){let n=s.attributes.position.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=t,r[a*3+1]=e,r[a*3+2]=i;return s.setAttribute("color",new Ot(r,3)),s.deleteAttribute("uv"),s}function Zg(s,t,e,i,n,r,a){let o=new C(s,t,e),l=new C(i,n,r),c=new qi(a,a,o.distanceTo(l),4,1,!0);return c.applyQuaternion(new He().setFromUnitVectors(new C(0,1,0),l.clone().sub(o).normalize())),c.translate((s+i)/2,(t+n)/2,(e+r)/2),cc(c,.05,.05,.05)}var ed=class{constructor(t,e){this.gruppo=new hi,this.mat=sb(t,e),this.t=-1,this.tp=-1,this.v=new C;let i=[];for(let h=0;h<=30;h++){let f=h/30,p=-19+41*f,v=f<.42?2.6+15.4*Math.pow(f/.42,.78):18*Math.sqrt(Math.max(0,1-Math.pow((f-.42)/.58,2.15)));i.push([Math.max(v,.02),p])}let n=Yg(i,24,.045,(h,f,p)=>{p>.36&&p<.5?h.setRGB(.55,.4,.1):p>.34&&p<.52?h.setRGB(.55,.05,.03):h.setRGB(...f%3===0?[.62,.58,.47]:[.42,.035,.025])}),r=cc(new Wi(3.2,2,2.4),.2,.11,.045);r.translate(0,-28,0);let a=cc(new Wi(3.5,.25,2.7),.09,.04,.02);a.translate(0,-27,0);let o=cc(new qi(.3,.4,1,8),.3,.3,.32);o.translate(0,-24,0);let l=[n,r,a,o];for(let h of[-1,1])for(let f of[-1,1])l.push(Zg(h*1.5,-27,f*1.1,h*1.8,-19,f*1.8,.05));this.pallone=new Yt(vr(l.map(h=>h.toNonIndexed())),this.mat),this.pallone.visible=!1,this.pallone.frustumCulled=!1;let c=[];for(let h=0;h<=10;h++){let f=h/10*1.45;c.push([Math.sin(f)*3.6+.02,Math.cos(f)*2.6])}let u=[Yg(c.reverse(),14,.06,(h,f)=>h.setRGB(...f%2?[.7,.67,.58]:[.03,.1,.12]))];for(let h=0;h<10;h++){let f=h/10*6.283;u.push(Zg(Math.cos(f)*3.5,.3,Math.sin(f)*3.5,0,-5.2,0,.018))}let d=(h,f,p,v,g,m,_,y=0)=>{h.rotateX(y),h.translate(f,p,v),u.push(cc(h,g,m,_))};d(new pn(.26,.6,4,10),0,-5.7,0,.03,.12,.15),d(new Rn(.17,10,8),0,-4.95,0,.5,.3,.2);for(let h of[-1,1])d(new pn(.1,.75,3,8),h*.16,-6.6,.1,.02,.02,.04,.3),d(new pn(.07,.6,3,8),h*.36,-5.05,0,.03,.12,.15);this.para=new Yt(vr(u.map(h=>h.index?h.toNonIndexed():h)),this.mat),this.para.visible=!1,this.para.frustumCulled=!1,this.gruppo.add(this.pallone,this.para)}arriva(){this.t=0,this.lato=0,this.pallone.visible=!0}via(){this.t>=0&&this.t<6.5&&(this.t=6.5)}paracadute(t){this.tp=0,this.para.visible=!0,this.para.position.set(t.x+5,t.y-2,t.z+2),this.v.set(4,-1,2)}aggiorna(t,e,i){if(this.t>=0){this.t+=t;let n=this.t/9,r=n<1?-900+860*(1-Math.pow(1-n,1.7)):-40+(this.t-9)*150;this.lato+=(-Math.sign(i.roll||1)*Math.min(1,Math.abs(i.roll)*3)-this.lato)*Math.min(1,t);let a=(this.lato||.2)*(26+22*Math.min(1,n));this.pallone.position.set(8+a,2+Math.sin(this.t*.5),r),this.pallone.rotation.set(Math.sin(this.t)*.02,this.t*.06,Math.sin(this.t*.7)*.02),r>260&&(this.t=-1,this.pallone.visible=!1)}if(this.tp>=0){this.tp+=t;let n=Math.min(1,this.tp/1.1),r=.06+.94*n*n*(3-2*n);this.para.scale.set(r,.5+.5*r,r),this.v.z+=(16-this.v.z)*Math.min(1,t*.5),this.v.y+=(-3-this.v.y)*t,this.para.position.addScaledVector(this.v,t),this.para.rotation.z=Math.sin(this.tp*1.6)*.16,this.tp>9&&(this.tp=-1,this.para.visible=!1)}}distruggi(){this.pallone.geometry.dispose(),this.para.geometry.dispose(),this.mat.dispose()}};function rb(s,t,e){let i=[],n=[],r=(o,l,c)=>{let u=i.length/3,d=s/2;for(let h=0;h<=s;h++)for(let f=0;f<=s;f++){let p=f-d,v=h-d,g=c===0&&(f===0||h===0||f===s||h===s)?1:0;i.push(p,v,c+g*.5)}for(let h=0;h<s;h++)for(let f=0;f<s;f++){let p=f-d,v=h-d;if(l&&p>=-l&&p<l&&v>=-l&&v<l)continue;let g=u+h*(s+1)+f;n.push(g,g+s+1,g+1,g+1,g+s+1,g+s+2)}};r(t,0,0),r(e,Math.floor(s/2*t/e)-1,1);let a=new Ft;return a.setAttribute("position",new Ot(new Float32Array(i),3)),a.setIndex(i.length/3>65535?new Ot(new Uint32Array(n),1):new Ot(new Uint16Array(n),1)),a}var ab={basso:[72,260,1300],medio:[128,150,750],alto:[176,110,600]},Jg=`
  uniform vec2 uScorri, uCelle; uniform float uRilievo, uQuotaT;
  vec2 posGriglia(out float orlo){
    float fuori = step(0.9, position.z); orlo = step(0.25, position.z) * (1.0 - fuori);
    float cella = mix(uCelle.x, uCelle.y, fuori);
    vec2 snap = floor(uScorri / uCelle.y) * uCelle.y;      // le celle restano ferme sul terreno
    return position.xy * cella + snap;
  }`,id=class{constructor(t,e,i,n){this.U=t,this.gruppo=new hi,this.u={uTerraC:{value:gi(70,78,50,255,!0)},uTerraN:{value:gi(128,128,0)},uTerraQ:{value:gi(0,0,0)},uOrig:{value:new Q},uVerso:{value:new Q(1,0)},uPartenza:{value:new Q(.5,.5)},uBase:{value:0},uChiuso:{value:new fe},uMare:{value:new ht},uNotte:{value:0},uPista:{value:new fe(0,0,0,0)},uSoloMare:{value:0},uCelle:{value:new Q},uOmbre:{value:.5},uQuotaT:{value:1500},uFitto:{value:1}};let r=`
      uniform vec2 uOrig, uVerso, uPartenza; uniform vec4 uChiuso; uniform float uBase;
      vec2 carta(vec2 m){ vec2 d = m - uOrig; vec2 u = uPartenza + vec2(uVerso.x * d.x - uVerso.y * d.y, uVerso.y * d.x + uVerso.x * d.y) / 40960.0; u.y += min(uChiuso.w, 0.0) * max(u.x - 1.0, 0.0); u.y = mix(u.y, max(u.y, 0.001), uChiuso.x); u.x = mix(u.x, min(u.x, 0.999), uChiuso.y * smoothstep(uChiuso.w - 0.01, uChiuso.w + 0.10, u.y)); return u; }      // dove il bordo \xE8 mare aperto, il mare continua
      vec2 pendenza(vec2 g, vec2 uv){ g *= 1.0 - 2.0 * mod(floor(uv), 2.0); return vec2(uVerso.x * g.x + uVerso.y * g.y, uVerso.x * g.y - uVerso.y * g.x); }`;this.mat=new ae({uniforms:Me(Kt(Kt(Kt({},t),this.u),n),{uRumori:e.rumori,uOnde:e.onde}),vertexShader:`${Jg}${r}
        uniform highp sampler2D uTerraQ; uniform float uSoloMare; uniform vec4 uPista; varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          float orlo; vec2 m = posGriglia(orlo); vM = m; float h = textureLod(uTerraQ, carta(m), 0.0).r * 1000.0 - uBase;
          // attorno alla pista il terreno si spiana a quota zero esatta
          vec2 dp = (m - uPista.xy) / vec2(2600.0, 4600.0); vPista = uPista.z * smoothstep(1.0, 0.55, length(dp));
          float y = mix(max(h, 0.0), 0.0, max(vPista, uSoloMare));
          vec2 r = m - uScorri; vP = vec3(r.x, y - uQuotaT - orlo * 260.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,fragmentShader:Ye+Tp+r+`
        uniform sampler2D uTerraC, uTerraN, uRumori, uOnde; uniform float uNotte, uTempo, uOmbre, uSoloMare, uQuotaT, uFitto; uniform vec3 uMare; uniform vec4 uPista;
        varying vec3 vP; varying vec2 vM; varying float vPista;
        float ru(vec2 m, float l){ return texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * m / l).b - 0.5; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist; vec2 uv = carta(vM); if (uChiuso.z > 0.5 && uSoloMare < 0.5 && (uv.y < 0.003 || uv.y < 0.45 && abs(uv.x - 0.5) > 0.497)) discard;      // a nord le Alpi vere, a sud la pianura continua
          vec3 nh = texture2D(uTerraN, uv).rgb, alb = texture2D(uTerraC, uv).rgb; vec2 pe = pendenza((nh.rg - 0.50196) * 3.2, uv);
          float acqua = mix(smoothstep(0.10, 0.45, nh.b), 1.0, uSoloMare) * (1.0 - step(0.02, vPista)), prof = mix(smoothstep(0.5, 1.0, nh.b), 1.0, uSoloMare);
          float largo = texture2D(uRumori, vM / 37000.0).g, ombra = 1.0 - uOmbre * smoothstep(0.50, 0.66, texture2D(uRumori, vM / 21000.0 + vec2(uTempo * 0.0004, 0.0)).g);
          vec3 col = vec3(0.0);
          if (uNotte > 0.5) {
            vec3 l = alb * alb * 1.25; float tr = 0.85 + 0.3 * sin(uTempo * 5.0 + largo * 400.0 + vM.x * 0.13);
            // sotto i 10 metri la singola lampada: il chiarore si rompe in punti
            float vic = smoothstep(9000.0, 1500.0, dist) * uFitto, p = smoothstep(0.16, 0.36, ru(vM, 260.0) + 0.5 * ru(vM, 97.0)); l *= mix(1.0, 0.45 + 3.2 * p, vic);
            col = l * l * 2.6 * tr + l * 0.50 + vec3(0.0016, 0.0022, 0.0032); col += (uColSole * 0.02 + uLampo * 0.25) * 0.10 * (0.6 + 0.4 * largo);
            if (vPista > 0.0) { float e2 = texture2D(uRumori, vM / 23.0).b, e3 = texture2D(uRumori, vM / 2.7).b; col = mix(col, vec3(0.085, 0.10, 0.055) * (0.4 + 0.7 * e2 + 0.5 * e3) * (uColSole * max(uSole.y, 0.0) * 0.3183 + uAmb + uLampo * 0.35), vPista * 0.95); }
          } else if (acqua < 0.999) {
            // la foto arriva a 10 m: nitidezza dai mipmap, poi il dettaglio sotto i 10 m si inventa secondo il tipo di suolo
            // tetti e argille restano caldi ma mai rosa
            alb.r = min(alb.r, mix(alb.r, alb.g * 1.16, 0.75)); alb.b = min(alb.b, mix(alb.b, alb.g * 0.84, 0.6));
            if (uFitto > 0.5) { vec3 m2 = texture2D(uTerraC, uv, 2.2).rgb; m2.r = min(m2.r, mix(m2.r, m2.g * 1.16, 0.75)); m2.b = min(m2.b, mix(m2.b, m2.g * 0.84, 0.6)); alb = max(alb + (alb - m2) * 0.55, alb * 0.35); }
            float L = dot(alb, vec3(0.3, 0.55, 0.15)), sat = (max(alb.r, max(alb.g, alb.b)) - min(alb.r, min(alb.g, alb.b))) / max(L, 0.01), bosco = smoothstep(0.085, 0.035, L);
            float v1 = smoothstep(14000.0, 2500.0, dist), v2 = smoothstep(6500.0, 1200.0, dist) * uFitto, a = ru(vM, 610.0), b = ru(vM, 173.0), c = v2 > 0.0 ? ru(vM, 61.0) : 0.0;
            alb *= 1.0 + a * 0.30 * v1 + b * (0.34 + 0.9 * bosco) * v1 * 0.8 + c * (0.35 + 1.1 * bosco) * v2;
            float pend = smoothstep(0.12, 0.55, length(pe)), v3 = smoothstep(4200.0, 900.0, dist) * uFitto, g1 = v3 > 0.0 ? ru(vM.yx, 27.0) : 0.0, sp = smoothstep(0.05, 0.25, abs(ru(vM + pe * 300.0, 340.0)) ) ; alb *= 1.0 + g1 * (0.55 + 0.5 * pend) * v3 - 0.22 * pend * (1.0 - sp) * v1; c += g1 * 0.8 * v3;
            vec3 N = normalize(vec3(-pe.x - (b + c) * (0.16 + 0.55 * bosco + 0.45 * pend) * v1, 1.0, -pe.y - (a + b + g1 * v3) * (0.16 + 0.55 * bosco + 0.45 * pend) * v1));
            if (vPista > 0.0) { // prato dell'aeroporto: chiazze secche, falciature, fili
              float e1 = texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * vM / 1730.0).g * 0.6 + texture2D(uRumori, mat2(0.6, -0.8, 0.8, 0.6) * vM / 317.0).b * 0.4, e2 = texture2D(uRumori, vM / 23.0).b, e3 = mix(texture2D(uRumori, vM / 2.7).b, 0.5, smoothstep(20.0, 180.0, dist)), fal = 0.5 + 0.5 * sin(vM.x * 0.35 + e1 * 3.0) * smoothstep(260.0, 60.0, dist);
              vec3 erba = mix(vec3(0.085, 0.118, 0.040), vec3(0.190, 0.185, 0.085), smoothstep(0.35, 0.72, e1 * 0.55 + e2 * 0.45)) * (0.55 + 0.9 * e3) * (0.86 + 0.14 * smoothstep(0.4, 0.6, fal)) * (0.75 + 0.5 * e2);
              float e4 = texture2D(uRumori, mat2(0.6, -0.8, 0.8, 0.6) * vM / 71.0).b, e5 = texture2D(uRumori, vM / 193.0 + 0.4).b; erba = mix(erba * (0.55 + 0.9 * e5), alb * (0.55 + 0.9 * e3), 0.5) * mix(1.0, 0.50, smoothstep(0.58, 0.66, e4) * smoothstep(0.45, 0.60, e5) * smoothstep(60.0, 260.0, abs(vM.x - uPista.x))); alb = mix(alb, erba, smoothstep(0.0, 0.25, vPista) * (1.0 - 0.9 * smoothstep(0.35, 1.0, length((vM - uPista.xy) / vec2(1400.0, 3600.0))))); N = normalize(mix(N, vec3(0.0, 1.0, 0.0), vPista * 0.9)); }
            // il sole basso \xE8 gi\xE0 filtrato dall'aria: il rilievo prende ombre piene sui versanti opposti
            float nl = max(dot(N, uSole), 0.0), proprio = smoothstep(-0.02, 0.10, dot(normalize(vec3(-pe.x, 1.0, -pe.y)), uSole)); vec2 om = ombraAereo(vP);
            col = alb * (uColSole * nl * proprio * ombra * (1.0 - om.x) * 0.3183 + mix(uAmb, dot(uAmb, vec3(0.3, 0.5, 0.2)) * vec3(1.0, 1.0, 1.06), 0.55) * (0.62 + 0.45 * N.y) * (1.0 - om.y) + uLampo * 0.3);
          }
          if (acqua > 0.0) {
            float lon = clamp(dist / 9000.0, 0.0, 1.0);
            vec2 o1 = texture2D(uOnde, vM / 260.0 + uTempo * vec2(0.010, 0.007)).rg - 0.5, o2 = texture2D(uOnde, vM.yx / 1150.0 - uTempo * vec2(0.003, 0.004)).rg - 0.5;
            vec3 o3 = texture2D(uOnde, vM / 61.0 + uTempo * vec2(-0.02, 0.03)).rgb - 0.5;
            float vento = texture2D(uRumori, vM / 9000.0 + uTempo * 0.0003).g;      // raffiche: chiazze lisce e increspate
            vec2 s = (o1 * mix(0.26, 0.0, smoothstep(0.0, 0.8, lon)) + o2 * mix(0.16, 0.015, smoothstep(5000.0, 22000.0, dist)) + o3.rg * 0.20 * smoothstep(1400.0, 100.0, dist)) * (0.55 + 0.9 * vento);
            vec3 N = normalize(vec3(s.x, 1.0, s.y)); float nv = max(-dot(N, V), 0.02), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); F *= mix(1.0, 0.62, lon);
            vec3 Rf = reflect(V, N); Rf.y = abs(Rf.y) + 0.03;
            vec3 fondo = mix(alb * vec3(0.55, 1.05, 1.05) + uMare * 0.6, uMare * 3.1416, smoothstep(0.0, 0.85, prof)) * (0.85 + 0.3 * largo);
            vec3 m = fondo * (uColSole * max(uSole.y, 0.0) * ombra * (1.0 - 0.6 * ombraAereo(vP).x) * 0.3183 + uAmb) * (1.0 - 0.5 * ombraAereo(vP).y);
            vec3 H = normalize(uSole - V); float rug = mix(0.012, 0.085, lon) * (0.6 + 0.8 * vento), nh2 = max(dot(N, H), 0.0), D = rug / (3.1416 * pow(nh2 * nh2 * (rug - 1.0) + 1.0, 2.0));
            vec4 sp = specchio(vP, s * 0.10, 0.004); m = mix(m, cieloDir(normalize(Rf)) * 0.92 * (1.0 - sp.a) + sp.rgb, max(F, sp.a * 0.10)) + uColSole * ombra * min(D, 30.0) * 0.085 * (0.25 + F);
            float riva = smoothstep(0.30, 0.0, prof) * smoothstep(0.50, 0.75, acqua) * smoothstep(0.42, 0.68, o3.b + 0.5 + 0.12 * sin(uTempo * 0.7 + largo * 90.0)) * smoothstep(3200.0, 500.0, dist);
            m += (uColSole * 0.10 + uAmb) * 0.55 * (riva * 0.4 + smoothstep(0.34, 0.05, prof) * smoothstep(0.5, 0.8, acqua) * 0.10 + smoothstep(0.30, 0.42, o3.b + o1.x * 0.3) * 0.25 * smoothstep(2500.0, 300.0, dist)) + uLampo * 0.02;
            col = mix(col, m, acqua * (uNotte > 0.5 ? 0.75 : 1.0));
          }
          gl_FragColor = vec4(conAria(col, V, dist), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.terra=new Yt(new Ft,this.mat),this.terra.frustumCulled=!1,this.terra.renderOrder=3,this.uN={uRilievo:{value:420},uQuotaT:{value:1500},uCelle:this.u.uCelle,uForza:{value:1}},this.matNubi=new ae({uniforms:Me(Kt(Kt({},t),this.uN),{uRumori:e.rumori}),transparent:!0,depthWrite:!1,vertexShader:`${Jg}
        uniform sampler2D uRumori; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ float a = textureLod(uRumori, m / 23000.0, 2.0).g, b = textureLod(uRumori, m / 9000.0 + 0.3, 2.0).g; return a * 0.65 + b * 0.35; }
        void main(){ float orlo; vec2 m = posGriglia(orlo); vM = m; vec2 r = m - uScorri;
          vP = vec3(r.x, (alt(m) - 0.5) * uRilievo * 2.2 - uQuotaT - orlo * 200.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Ye+`
        uniform sampler2D uRumori; uniform float uRilievo, uForza, uTempo; varying vec3 vP; varying vec2 vM;
        // cime a cavolfiore: il rumore ripiegato fa cupole tonde e solchi stretti, a tre scale
        float cupole(vec2 m){ return 1.0 - abs(texture2D(uRumori, m).g * 2.0 - 1.0); }
        float alt(vec2 m){ float g = texture2D(uRumori, m / 23000.0).g * 0.58 + texture2D(uRumori, m / 9000.0 + 0.3).g * 0.30; return g + 0.12 * 0.5 + (cupole(m / 4300.0) - 0.62) * 0.11 + (cupole(m / 1500.0 + 0.2) - 0.62) * 0.028 + (cupole(m / 560.0 + 0.7) - 0.62) * 0.008; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float e = 90.0 + dist * 0.012, h = alt(vM), hx = alt(vM + vec2(e, 0.0)), hz = alt(vM + vec2(0.0, e));
          vec3 N = normalize(vec3((h - hx) * uRilievo * 3.4 / e, 1.0, (h - hz) * uRilievo * 3.4 / e));
          float ho = alt(vM + uSole.xz * (420.0 + dist * 0.01));          // ombra portata dalle creste
          float om = smoothstep(0.10, -0.05, ho - h - uSole.y * 0.10);
          float nl = clamp(dot(N, uSole) * 0.70 + 0.30, 0.0, 1.0), basso = smoothstep(0.35, 0.08, uSole.y);      // sole basso: creste accese, conche blu-viola
          float cs = max(dot(V, uSole), 0.0), ao = smoothstep(0.30, 0.62, h);
          vec3 col = uColSole * 0.285 * nl * mix(0.45, 1.0, om) * (0.55 + 0.45 * ao) * (1.0 + 1.1 * pow(cs, 5.0)) * (1.0 + 0.5 * basso) + uAmb * mix(vec3(1.0), vec3(0.82, 0.94, 1.02), basso) * (0.50 + 0.55 * ao) + uLampo * 0.4 * ao;
          float a = smoothstep(0.37, 0.50, h) * uForza * (1.0 - 0.25 * exp(-dist * 0.0004));
          a *= smoothstep(60.0, 500.0, dist);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.nubi=new Yt(this.terra.geometry,this.matNubi),this.nubi.frustumCulled=!1,this.nubi.renderOrder=6,this.nubi.visible=!1,this.uC={uAlpi:{value:gi(0,0,0)}},this.cima=new Yt(new Ft,new ae({uniforms:Me(Kt(Kt(Kt({},t),this.u),this.uC),{uRumori:e.rumori}),vertexShader:`uniform highp sampler2D uAlpi; uniform vec2 uScorri; uniform float uQuotaT; ${r} varying vec3 vP; varying vec2 vG; varying float vH;
        void main(){ vG = position.xy; vec2 q = vec2(vG.x * 160000.0 - 90000.0, vG.y * 110000.0 - 85000.0), d = (q / 40960.0 + 0.5 - uPartenza) * 40960.0;
          vec2 m = uOrig + vec2(uVerso.x * d.x + uVerso.y * d.y, uVerso.x * d.y - uVerso.y * d.x), r = m - uScorri; vH = textureLod(uAlpi, vG, 0.0).r * 1000.0;
          // sotto il ritaglio vero la maglia grossa si nasconde
          vec2 b = abs(q) / 20480.0; float dentro = max(1.0 - smoothstep(0.93, 1.0, max(b.x, b.y)), smoothstep(-2600.0, -1900.0, q.y));
          vP = vec3(r.x, vH - uBase - uQuotaT - dot(r, r) * 7.8e-8 - dentro * 900.0, r.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Ye+`uniform sampler2D uAlpi, uRumori; uniform vec2 uVerso; varying vec3 vP; varying vec2 vG; varying float vH;
        float q(vec2 o){ return texture2D(uAlpi, vG + o / vec2(640.0, 440.0)).r * 1000.0; }
        void main(){
          vec2 g = vec2(q(vec2(1.0, 0.0)) - q(vec2(-1.0, 0.0)), q(vec2(0.0, 1.0)) - q(vec2(0.0, -1.0))) / 500.0; float r1 = texture2D(uRumori, vG * vec2(61.0, 42.0)).b - 0.5, r2 = texture2D(uRumori, vG.yx * vec2(97.0, 141.0)).b - 0.5;
          g += vec2(r1 + r2 * 0.6, r2 - r1 * 0.6) * (0.25 + 0.5 * smoothstep(0.3, 1.0, length(g))); vec3 N = normalize(vec3(-(uVerso.x * g.x + uVerso.y * g.y), 1.0, -(uVerso.x * g.y - uVerso.y * g.x)));
          float p = length(g), h = vH + (r1 + r2) * 420.0;
          vec3 c = mix(vec3(0.030, 0.050, 0.022), vec3(0.105, 0.110, 0.050), smoothstep(1500.0, 2050.0, h)); c = mix(c, vec3(0.170, 0.155, 0.135) * (0.8 + 0.8 * (r1 + 0.5)), max(smoothstep(2250.0, 2700.0, h), smoothstep(0.75, 1.15, p)));
          c = mix(c, vec3(0.70, 0.73, 0.78), smoothstep(2950.0, 3350.0, h) * smoothstep(1.25, 0.70, p));      // estate: solo ghiacciai e nevai alti
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          vec3 col = c * (uColSole * max(dot(N, uSole), 0.0) * 0.3183 + uAmb * (0.6 + 0.4 * N.y));
          gl_FragColor = vec4(conAria(col, V, dist * 0.62), 1.0);      // mattina tersa: le cime restano leggibili
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.cima.frustumCulled=!1,this.cima.renderOrder=4,this.cima.visible=!1,this.gruppo.add(this.terra,this.nubi,this.cima),this.livello(i)}livello(t){let[e,i,n]=ab[t];this.terra.geometry.dispose(),this.terra.geometry=this.nubi.geometry=rb(e,i,n),this.u.uCelle.value.set(i,n)}imposta(t){let e=this.u,i=t.rotta*Math.PI/180;e.uVerso.value.set(Math.cos(i),Math.sin(i)),e.uPartenza.value.set(t.parte[0],t.parte[1]),e.uBase.value=t.base,e.uChiuso.value.fromArray(t.chiuso||[0,0,0,0]),e.uOrig.value.copy(this.U.uScorri.value),e.uMare.value.setRGB(t.mare[0],t.mare[1],t.mare[2],ki),e.uNotte.value=t.notte?1:0,e.uOmbre.value=t.notte?0:t.nubi.coperta*1.15,this.nubi.visible=!!t.mareNubi,this.uN.uForza.value=t.densaNubi||1,this.uN.uRilievo.value=t.densaNubi?70:420}maglia(t){let e=Math.round(t*.6875),i=new Float32Array((t+1)*(e+1)*3),n=new Uint32Array(t*e*6),r=0;for(let o=0;o<=e;o++)for(let l=0;l<=t;l++)i[r++]=l/t,i[r++]=o/e,i[r++]=0;r=0;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=o*(t+1)+l;n[r++]=c,n[r++]=c+t+1,n[r++]=c+1,n[r++]=c+1,n[r++]=c+t+1,n[r++]=c+t+2}this.cima.geometry.dispose();let a=this.cima.geometry=new Ft;a.setAttribute("position",new Ot(i,3)),a.setIndex(new Ot(n,1))}ancora(t,e,i,n,r=0){this.u.uBase.value=r;let a=n*Math.PI/180;this.u.uVerso.value.set(Math.cos(a),Math.sin(a)),this.u.uPartenza.value.set(i[0],i[1]),this.u.uOrig.value.set(t,e)}aggiorna(t,e){this.u.uQuotaT.value=t,this.uN.uQuotaT.value=e}distruggi(){this.terra.geometry.dispose(),this.cima.geometry.dispose(),this.cima.material.dispose(),this.uC.uAlpi.value.dispose(),this.mat.dispose(),this.matNubi.dispose();for(let t of["uTerraC","uTerraN","uTerraQ"])this.u[t].value.dispose()}};var Ap=`
uniform sampler2D uNubi;
// uv nella cella (0..1, v in gi\xF9), L nel sistema del cartellone. Ritorna luce (x) , luce del cielo (y), opacit\xE0 (z)
vec3 seiLuci(vec2 uv, float cella, vec3 L){
  vec2 a = vec2((clamp(uv.x, 0.004, 0.996) + cella) * 0.25, clamp(uv.y, 0.004, 0.996) / 3.0);
  vec3 p = texture2D(uNubi, a).rgb, n = texture2D(uNubi, a + vec2(0.0, 0.3333333)).rgb; p *= p; n *= n;
  float al = texture2D(uNubi, a + vec2(0.0, 0.6666667)).r;
  vec3 w = L * L;
  float luce = w.x * (L.x > 0.0 ? p.x : p.y) + w.y * (L.y > 0.0 ? p.z : n.x) + w.z * (L.z > 0.0 ? n.y : n.z);
  return vec3(luce, p.z * 0.55 + (p.x + p.y + n.y) * 0.12 + n.x * 0.08, al);
}`,Ba=150,ob=12e3,wp=2e4,uc=4500,nd=1,qe=()=>(nd=nd*16807%2147483647,nd/2147483647),sd=class{constructor(t,e){let i=new jn;i.setAttribute("position",new Ot(new Float32Array([-1,-.42,0,1,-.42,0,1,1.58,0,-1,1.58,0]),3)),i.setIndex([0,1,2,0,2,3]),this.aPos=new fi(new Float32Array(Ba*4),4).setUsage(Un),this.aDat=new fi(new Float32Array(Ba*4),4).setUsage(Un),i.setAttribute("aPos",this.aPos),i.setAttribute("aDat",this.aDat),i.instanceCount=0,this.u={uTinta:{value:1}},this.mat=new ae({uniforms:Me(Kt(Kt({},t),this.u),{uNubi:e.nubi,uRumori:e.rumori}),transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 aPos, aDat; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 1.0);
          C.y *= 0.55; C = normalize(C);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R);
          vP = aPos.xyz + R * position.x * aPos.w + S * position.y * aPos.w * aDat.w;
          vL = vec3(dot(uSole, R) * aDat.y, dot(uSole, S), dot(uSole, C)); vL = normalize(vL);
          vUv = vec2(position.x * 0.5 * aDat.y + 0.5, (1.58 - position.y) * 0.5); vDat = vec4(aDat.x, aDat.z, aPos.w, aPos.x * 0.001);
          vDat.y *= smoothstep(2.3, 4.0, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
          if (vDat.y < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:Ye+Ap+`
        uniform sampler2D uRumori; uniform float uTinta; varying vec2 vUv; varying vec3 vL, vP; varying vec4 vDat;
        void main(){
          vec3 k = seiLuci(vUv, vDat.x, vL);
          float bordo = texture2D(uRumori, vUv * 2.3 + vDat.w).b;
          float a = smoothstep(0.0, 1.0, k.z + (bordo - 0.5) * 0.9 * k.z * (1.0 - k.z) * 2.0) * vDat.y;
          if (a < 0.004) discard;
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist;
          float cs = max(dot(V, uSole), 0.0);
          float grana = texture2D(uRumori, vUv * vec2(1.1, 0.7) + vDat.w * 0.37 + k.x * 0.06).b;
          float luce = pow(k.x, 1.35) * (0.66 + 0.62 * grana) * (0.95 + 1.7 * pow(cs, 7.0) * (1.0 - k.z * 0.5) + 3.2 * pow(cs, 5.0) * smoothstep(0.85, 0.25, k.z));
          vec3 col = uColSole * 0.262 * luce * uTinta + uAmb * (0.16 + 0.95 * k.y) * (0.8 + 0.4 * grana) * mix(0.6, 1.0, uTinta) + uLampo * (0.15 + k.y * 1.4);
          gl_FragColor = vec4(conAria(col, V, dist), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.mesh=new Yt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.n=0,this.dati=[];for(let n=0;n<Ba;n++)this.dati.push({x:0,y:0,z:0,s:0,c:0,f:1,a:1,h:1,d:0});this.ord=new Uint16Array(Ba),this.base=1300,this.attraversa=0}semina(t,e){nd=77+t.rotta*13;let i=Math.round((e==="basso"?17:e==="medio"?32:26)*t.nubi.n),n=e==="basso"?1:4;this.n=0,this.u.uTinta.value=t.nubi.tinta;for(let a=0;a<i&&e!=="alto";a++){let o=(700+qe()*1300)*(t.nubi.misura||1),l=qe()<.45?0:qe()<.5?1:2,c=(qe()*2-1)*ob,u=uc-qe()*(wp+uc),d=(qe()-.5)*260;Math.abs(c)<o+500&&(c=Math.sign(c||1)*(o+500+qe()*900));for(let h=0;h<n&&this.n<Ba;h++){let f=this.dati[this.n++],p=h===0?1:.38+qe()*.34;f.x=c+(h?(qe()*2-1)*o*1.1:0),f.z=u+(h?(qe()*2-1)*o*.9:0),f.y=d+(h?qe()*60:0),f.s=o*p,f.c=h?qe()*3|0:l,f.f=qe()<.5?-1:1,f.a=1,f.h=.8+qe()*.45}}let r=t.notte?e==="basso"?4:12:0;for(let a=0;a<r&&this.n<Ba;a++){let o=this.dati[this.n++];o.x=(qe()<.5?-1:1)*(90+qe()*420),o.y=(qe()-.5)*240,o.z=400-qe()*2600,o.s=50+qe()*110,o.c=3,o.f=qe()<.5?-1:1,o.a=.34+qe()*.25,o.h=.6,o.vicino=1}for(let a=0;a<this.n;a++)this.ord[a]=a,this.dati[a].s>200&&(this.dati[a].vicino=0);this.mesh.geometry.instanceCount=this.n}aggiorna(t,e,i,n){let r=this.dati,a=this.ord,o=this.aPos.array,l=this.aDat.array;for(let c=0;c<this.n;c++){let u=r[c];u.z+=t,u.x-=e,u.vicino?u.z>400&&(u.z-=3e3,u.y=(qe()-.5)*240):u.z>uc&&(u.z-=wp+uc);let d=u.vicino?u.y:u.y+this.base-i,h=u.x-n.x,f=d-n.y,p=u.z-n.z;u.d=h*h+f*f+p*p,u.yy=d}for(let c=1;c<this.n;c++){let u=a[c],d=r[u].d,h=c-1;for(;h>=0&&r[a[h]].d<d;)a[h+1]=a[h],h--;a[h+1]=u}for(let c=0;c<this.n;c++){let u=r[a[c]],d=c*4,h=u.vicino?Math.min(1,(2600+u.z)/700,(400-u.z)/150):Math.min(1,(wp+u.z)/3500,(uc-u.z)/900);o[d]=u.x,o[d+1]=u.yy,o[d+2]=u.z,o[d+3]=u.s,l[d]=u.c,l[d+1]=u.f,l[d+2]=u.a*Math.max(0,h),l[d+3]=u.h}this.aPos.needsUpdate=!0,this.aDat.needsUpdate=!0}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}};var $g=new ht,Qg=24,Rp=23,Cp=22,lb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cb={5120:127,5121:255,5122:32767,5123:65535,5126:1},Kg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function ub(s){let t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("GLB non valido");let e=t.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,e))),n=28+e,r=(c,u)=>{let d=i.accessors[c],h=i.bufferViews[d.bufferView],f=Kg[d.type],p=lb[d.componentType],v=h.byteStride||f*p.BYTES_PER_ELEMENT,g=n+(h.byteOffset||0)+(d.byteOffset||0),m=v/p.BYTES_PER_ELEMENT,_=new p(s,g,(d.count-1)*m+f);if(!u)return new p(_);let y=new Float32Array(d.count*f),M=d.normalized?1/cb[d.componentType]:1;for(let b=0;b<d.count;b++)for(let S=0;S<f;S++)y[b*f+S]=_[b*m+S]*M;return y},a=[];for(let c of i.nodes){if(c.mesh===void 0)continue;let u=c.translation||[0,0,0],d=c.scale||[1,1,1];for(let h of i.meshes[c.mesh].primitives){let f=new Ft,p=r(h.attributes.POSITION,!0);for(let y=0;y<p.length;y++)p[y]=p[y]*d[y%3]+u[y%3];f.setAttribute("position",new Ot(p,3)),f.setAttribute("normal",new Ot(r(h.attributes.NORMAL,!0),3)),f.setAttribute("uv",new Ot(r(h.attributes.TEXCOORD_0,!0),2));let v=h.attributes.COLOR_0!==void 0?r(h.attributes.COLOR_0,!0):null,g=p.length/3,m=new Float32Array(g),_=v?Kg[i.accessors[h.attributes.COLOR_0].type]:0;for(let y=0;y<g;y++)m[y]=v?v[y*_]:1;f.setAttribute("aOmbra",new Ot(m,1)),f.setIndex(new Ot(r(h.indices),1)),a.push({nome:c.name,geo:f,mat:i.materials[h.material].name,extra:c.extras||{}})}}let o=(i.images||[]).map(c=>{let u=i.bufferViews[c.bufferView];return new Blob([new Uint8Array(s,n+(u.byteOffset||0),u.byteLength)],{type:c.mimeType})}),l=(i.images||[]).map(c=>c.name);return{nodi:a,immagini:o,nomi:l}}var rd=`
attribute float aPezzo; attribute float aOmbra; attribute vec3 aGiro; uniform float uVia[${Qg}]; uniform float uFless, uFlessAs, uFlap, uTremo; varying float vOmbra; varying vec3 vLoc;
vec3 mossa(vec3 p){
  p += aGiro * uFlap;
  float q = max(abs(p.x) - 2.0, 0.0) / 15.0; p.y += (uFless + sign(p.x) * uFlessAs) * q * q + uTremo * q * q * q * (1.0 + 0.3 * sign(p.x)) - 0.10 * uTremo * max(p.z - 1.0, 0.0) * q * q;   // le punte tremano e torcono
  return p;
}`,ad=class{constructor(t,e){this.U=t,this.gruppo=new hi,this.u={uVia:{value:new Float32Array(Qg)},uFless:{value:0},uFlessAs:{value:0},uTremo:{value:0},uFlap:{value:0},uFuliggine:{value:0},uNotteA:{value:0}},this.u.uVia.value[Rp]=1,this.u.uVia.value[Cp]=1,this.pezzi=[],this.volanti=[],this.ventole=[],this.dischi=[],this.giri=[1,1],this.angolo=[0,0],this.motoreSx=new C(-5.65,-2.2,1.2),this.motoreDx=new C(5.65,-2.2,1.2),this.emoji={value:gi(20,20,24)},this.uF={uEmoji:this.emoji,uAcceso:{value:.5},uCabina:{value:new ht(1,.8,.55)}},this.materiali={};let i=r=>{let a=r==="fus"?new ir({color:16777215,roughness:1,metalness:1,clearcoat:0,clearcoatRoughness:.07}):new ys({color:16777215,roughness:1,metalness:1});return a.map=gi(225,224,218,255,!0),a.roughnessMap=a.metalnessMap=gi(255,110,0),a.normalMap=null,a.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u,{uLampo:t.uLampo}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+rd).replace("#include <begin_vertex>","vec3 transformed = mossa(position); vOmbra = aOmbra; vLoc = position;").replace("#include <project_vertex>",`#include <project_vertex>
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
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uNotteA * vec3(1.0, 0.93, 0.80) * (smoothstep(2.0, 7.0, vLoc.y) * smoothstep(10.0, 17.0, vLoc.z) * 0.55 + 0.16 * smoothstep(3.0, 0.0, abs(vLoc.z + 1.0) - 4.0) * smoothstep(3.5, 1.9, abs(vLoc.x)));`)},a.customProgramCacheKey=()=>"aereo"+r,this.materiali[r]=a,a};i("fus"),i("ali"),this.ombraMat=new Ms({depthPacking:Uh}),this.ombraMat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+rd).replace("#include <begin_vertex>","vec3 transformed = mossa(position);").replace("#include <project_vertex>",`#include <project_vertex>
if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`)};let n=r=>new ae({uniforms:Kt(Kt(Kt({},t),this.u),this.uF),transparent:!r,depthWrite:r,vertexShader:rd+`varying vec2 vUv; varying vec3 vP, vN, vV;
        void main(){ vec4 w = modelMatrix * vec4(mossa(position), 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vLoc = position; vOmbra = aOmbra;
          vV = transpose(mat3(modelMatrix)) * (cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ye+(r?`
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
        }`});this.matFin=n(!0),this.matVetri=n(!1),this.semplice()}semplice(){let t=[],e=(l,c,u,d,h=0,f=0,p=0)=>(l=(l.index,l),l.rotateX(h),l.rotateY(f),l.rotateZ(p),l.translate(c,u,d),t.push(l),l),i=(l,c,u,d,h,f,p,v)=>{let g=new Wi(1,1,1,6,1,4),m=g.attributes.position;for(let _=0;_<m.count;_++){let y=m.getX(_)+.5,M=c+(d-c)*y,b=m.getZ(_)+.5;m.setXYZ(_,l+(u-l)*y,f+(p-f)*y+m.getY(_)*v*M*Math.sin(Math.PI*Math.min(1,b*.9+.1)),h*y+b*M)}return g.computeVertexNormals(),g},n=new pn(2,27,8,24);e(n,0,0,.5,Math.PI/2);let r=new vs(1.9,9,20);e(r,0,.7,17.5,Math.PI/2);for(let l of[1,-1])t.push(i(1.5*l,6.6,16.8*l,1.5,7.9,-1.2,.3,.12)),t[t.length-1].translate(0,0,-5),t.push(i(.5*l,3.8,6.2*l,1.3,3.6,.9,1.5,.1)),t[t.length-1].translate(0,0,14.6),e(new qi(1.1,.8,4.4,20),5.65*l,-2.2,-4.2,-Math.PI/2);let a=i(0,5.6,6,2,4.6,0,0,.1);e(a,0,1.7,12.5,0,0,Math.PI/2);let o=vr(t.map(l=>{let c=l.toNonIndexed();return c.deleteAttribute("uv"),c.setAttribute("uv",new Ot(new Float32Array(c.attributes.position.count*2),2)),c}));this.completa(o,0),this.corpo=new Yt(o,this.materiali.ali),this.gruppo.add(this.corpo),this.pezzi=[]}completa(t,e,i){let n=t.attributes.position.count;t.attributes.aOmbra||t.setAttribute("aOmbra",new Ot(new Float32Array(n).fill(1),1)),t.setAttribute("aPezzo",new Ot(new Float32Array(n).fill(e),1));let r=new Float32Array(n*3);if(i&&i.cerniera){let[a,o]=i.cerniera,l=new C().fromArray(a),c=new C().fromArray(o).sub(l).normalize(),u=new C,d=t.attributes.position;c.x<0&&c.negate();for(let h=0;h<n;h++)u.fromBufferAttribute(d,h).sub(l),u.crossVectors(c,u).toArray(r,h*3)}t.setAttribute("aGiro",new Ot(r,3))}async carica(t,e){let i=await t.scarica("aereo.glb"),n=ub(await i.arrayBuffer());this.immagini=n;let r={fus:[],ali:[]},a=1,o=[];for(let c of n.nodi){if(c.nome==="finestrini"||c.nome==="vetri"){this.completa(c.geo,0);let d=new Yt(c.geo,c.nome==="vetri"?this.matVetri:this.matFin);d.castShadow=!0,d.renderOrder=c.nome==="vetri"?9:0,this.gruppo.add(d);continue}if(c.nome.startsWith("ventola")){this.completa(c.geo,0);let d=c.extra.perno,h=new Yt(c.geo,this.materiali.ali);c.geo.translate(-d[0],-d[1],-d[2]),h.position.fromArray(d),this.ventole.push(h),this.gruppo.add(h),this.disco(c.geo,d);continue}let u=0;if(c.nome==="carrello")u=Rp;else if(c.nome.startsWith("scivolo"))u=Cp;else if(c.nome.startsWith("pz_")){u=a++,this.completa(c.geo,0);let d=new C().fromArray(c.extra.perno),h=c.geo.clone();h.translate(-d.x,-d.y,-d.z),h.computeBoundingSphere();let f=new Yt(h,this.materiali[c.mat]);f.visible=!1,f.frustumCulled=!1,o.push({nome:c.nome.slice(3),id:u,perno:d,mesh:f,raggio:h.boundingSphere.radius,t:-1,v:new C,w:new C,ordine:c.extra.ordine||99})}this.completa(c.geo,u,c.extra),r[c.mat].push(c.geo)}let l=async(c,u,d,h)=>{let f=n.nomi.indexOf(c);if(f<0)return;let p=await lc(n.immagini[f],{srgb:u,ridotta:e,ripeti:!1,aniso:e?4:8});for(let v of h)d[v]=p;d.needsUpdate=!0};this.vesti=async c=>{let{fus:u,ali:d}=this.materiali;await l("fus_colore",!0,u,["map"]),await l("fus_orm",!1,u,["roughnessMap","metalnessMap"]),await l("ali_colore",!0,d,["map"]),await l("ali_orm",!1,d,["roughnessMap","metalnessMap"]),c||(await l("fus_normale",!1,u,["normalMap"]),await l("ali_normale",!1,d,["normalMap"]))},await this.vesti(e),this.gruppo.remove(this.corpo),this.corpo.geometry.dispose(),this.corpo=new hi;for(let c of["fus","ali"]){let u=vr(r[c].map(h=>h)),d=new Yt(u,this.materiali[c]);d.castShadow=d.receiveShadow=!0,d.customDepthMaterial=this.ombraMat,this.corpo.add(d),r[c].forEach(h=>h.dispose())}this.gruppo.add(this.corpo),o.sort((c,u)=>c.ordine-u.ordine),this.pezzi=o,this.vero=!0}async svale(t){let e=await fetch(t).then(a=>{if(!a.ok)throw new Error("svale");return a.blob()}),i=await lc(e,{srgb:!0,ripeti:!1}),n=new bi(.8,.8*734/564);for(let a=0,o=n.attributes.uv;a<o.count;a++)o.setY(a,1-o.getY(a));let r=new Yt(n,new $i({map:i,transparent:!0,alphaTest:.35,side:Ve,toneMapped:!1,depthWrite:!0}));r.position.set(-.5,.66,-14.02),r.rotation.set(.1,Math.PI+.42,-.34,"YXZ"),r.renderOrder=1,this.capitano=r,this.gruppo.add(r)}facce(t){let e=document.createElement("canvas");e.width=800,e.height=320;let i=e.getContext("2d");i.textAlign="center",i.textBaseline="middle",i.font='118px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';for(let r=0;r<Math.min(10,t.length);r++){let a=t[r],o=r%5*160+80,l=(r/5|0)*160+80;a.stato==="a"?i.fillText(a.e,o,l+10):(i.fillStyle=a.stato==="t"?"#8d8a80":"#6d7f86",i.fillRect(o-78,l-78,156,a.stato==="t"?156:70),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(o-78,l+(a.stato==="t"?66:-16),156,6))}let n=new Jn(e);n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=Bi,this.emoji.value.dispose(),this.emoji.value=n}stacca(t){let e=this.pezzi.find(n=>n.t===-1);if(!e)return null;if(this.u.uVia.value[e.id]=1,e.t=t?-2:0,t)return e;e.mesh.parent==null&&this.radice.add(e.mesh),e.mesh.visible=!0,this.gruppo.updateMatrixWorld(),e.mesh.position.copy(e.perno).applyMatrix4(this.gruppo.matrixWorld),e.mesh.quaternion.copy(this.gruppo.quaternion);let i=Math.sign(e.perno.x||Math.random()-.5);return e.v.set(i*(1.5+Math.random()*3),3.5+Math.random()*3,3),e.w.set(3+Math.random()*4,(Math.random()-.5)*5,(Math.random()-.5)*7),e}quantiPersi(){let t=0;for(let e of this.pezzi)e.t!==-1&&t++;return t}ripara(){for(let t of this.pezzi)t.t=-1,t.mesh.visible=!1,this.u.uVia.value[t.id]=0}disco(t,e){t.computeBoundingBox();let i=t.boundingBox,n=Math.min(i.max.x,i.max.y)*.985,r={uGiri:{value:0},uAmb:this.U.uAmb,uTempo:this.U.uTempo},a=new er(n*.3,n,48,1);a.rotateY(Math.PI);let o=new Yt(a,new ae({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uGiri, uTempo; uniform vec3 uAmb; varying vec2 vQ; void main(){
        float a = atan(vQ.y, vQ.x), q = length(vQ) / ${n.toFixed(3)}; float s = 0.5 + 0.5 * sin(a * 2.0 + q * 2.6 - uTempo * 7.0) * 0.5 + 0.12 * sin(a * 22.0 + q * 5.0 + uTempo * 3.0);
        vec3 c = uAmb * mix(0.055, 0.22, s) * mix(0.55, 1.15, q); gl_FragColor = vec4(c, smoothstep(0.12, 0.8, uGiri) * 0.82);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.u=r,o.position.set(e[0],e[1],e[2]+i.min.z-.03),o.renderOrder=6,this.dischi.push(o),this.gruppo.add(o)}lucido(t){let e=this.materiali.fus;e.clearcoat=t?.75:0,e.needsUpdate=!0}aggiorna(t,e){for(let i=0;i<2;i++){let n=i===0&&!e.motore?.06:e.rpm;this.giri[i]+=(n-this.giri[i])*Math.min(1,t*.9),this.angolo[i]+=this.giri[i]*t*23,this.ventole[i]&&(this.ventole[i].rotation.z=this.angolo[i]),this.dischi[i]&&(this.dischi[i].u.uGiri.value=this.giri[i],this.dischi[i].visible=this.giri[i]>.12)}for(let i of this.pezzi){if(i.t<0)continue;i.t+=t;let n=i.mesh;i.v.z+=(62-i.v.z)*Math.min(1,t*1.1),i.v.y-=9.8*t,n.position.addScaledVector(i.v,t);let r=Math.min(1,i.t*2);n.rotateX(i.w.x*t*r),n.rotateY(i.w.y*t*r),n.rotateZ(i.w.z*t*r),i.t>6&&(i.t=-2,n.visible=!1)}}sagoma(t,e,i){if(this.nero||(this.nero=new ae({uniforms:this.u,side:Ve,depthTest:!1,depthWrite:!1,vertexShader:rd+"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(mossa(position), 1.0); if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.0); }"}),this.scenaN=new Si,this.scenaN.matrixWorldAutoUpdate=!1,this.nere=[]),!this.nere.length)for(let a of this.corpo.children){let o=new Yt(a.geometry,this.nero);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.nere.push(o),this.scenaN.add(o)}for(let a of this.nere)a.matrixWorld.copy(this.gruppo.matrixWorld);t.getClearColor($g);let n=t.getRenderTarget(),r=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setRenderTarget(e),t.setClearColor(0,1),t.clear(),t.render(this.scenaN,i),t.setRenderTarget(n),t.setClearColor($g,1),t.shadowMap.enabled=r}carrello(t){this.u.uVia.value[Rp]=t?0:1}scivoli(t){this.u.uVia.value[Cp]=t?0:1}distruggi(){this.gruppo.traverse(t=>{t.geometry&&t.geometry.dispose()});for(let t of this.pezzi)t.mesh.geometry.dispose();for(let t of[...Object.values(this.materiali),this.matFin,this.matVetri,this.ombraMat]){for(let e of["map","normalMap","roughnessMap"])t[e]&&t[e].dispose();t.dispose()}this.capitano&&(this.capitano.material.map.dispose(),this.capitano.material.dispose()),this.emoji.value.dispose()}};var ud=0,ev=1,hc=2,hd=3,hb=4,od=12,ld=class{constructor(t,e,i=260){this.max=i,this.n=0,this.limite=i;let n=a=>new Float32Array(i*a);this.p=n(3),this.v=n(3),this.k=n(6),this.seme=n(1),this.prossima=od;for(let a=0;a<i;a++)this.k[a*6]=9,this.k[a*6+1]=1,this.seme[a]=Math.random();let r=new jn;r.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.aPos=new fi(n(4),4).setUsage(Un),this.aDat=new fi(n(4),4).setUsage(Un),this.aCol=new fi(n(3),3).setUsage(Un),r.setAttribute("aPos",this.aPos),r.setAttribute("aDat",this.aDat),r.setAttribute("aCol",this.aCol),r.instanceCount=0,this.mat=new ae({uniforms:Me(Kt({},t),{uNubi:e.nubi,uRumori:e.rumori,uSuolo:this.uSuolo={value:-1e9}}),transparent:!0,depthWrite:!1,blending:Pi,blendSrc:ii,blendDst:es,blendSrcAlpha:ii,blendDstAlpha:es,vertexShader:`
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
        }`,fragmentShader:Ye+Ap+`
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
          vec3 base = luce ? col : col / max(a, 1e-4);
          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(luce ? gl_FragColor.rgb : gl_FragColor.rgb * a, a);
        }`}),this.mesh=new Yt(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}nasci(t,e,i,n,r,a,o,l,c,u,d,h=1,f=1,p=1){let v=this.prossima;this.prossima=v+1>=this.limite?od:v+1;let g=v*3,m=v*6;this.p[g]=e,this.p[g+1]=i,this.p[g+2]=n,this.v[g]=r,this.v[g+1]=a,this.v[g+2]=o,this.k[m]=0,this.k[m+1]=u,this.k[m+2]=l,this.k[m+3]=c,this.k[m+4]=t,this.k[m+5]=d;let _=this.aCol.array;_[g]=h,_[g+1]=f,_[g+2]=p}luce(t,e,i,n,r,a,o,l,c){let u=t*3,d=t*6,h=this.aCol.array;this.p[u]=e,this.p[u+1]=i,this.p[u+2]=n,this.v[u]=this.v[u+1]=this.v[u+2]=0,this.k[d]=0,this.k[d+1]=1,this.k[d+2]=this.k[d+3]=a>.01?r:0,this.k[d+4]=hb,this.k[d+5]=a,h[u]=o,h[u+1]=l,h[u+2]=c}aggiorna(t,e){this.uSuolo.value=e;let{p:i,v:n,k:r}=this,a=this.aPos.array,o=this.aDat.array;for(let l=0;l<this.max;l++){let c=l*3,u=l*6,d=l*4,h=r[u]/r[u+1];if(l>=this.limite||h>=1){a[d+3]=0;continue}let f=r[u+4];l>=od&&(r[u]+=t,f===hd?n[c+1]-=9.8*t:f===hc?n[c+1]-=2*t:n[c+1]+=1.2*t,i[c]+=n[c]*t,i[c+1]+=n[c+1]*t,i[c+2]+=n[c+2]*t,i[c+1]<e+.3&&(i[c+1]=e+.3,n[c+1]=Math.abs(n[c+1])*.2)),a[d]=i[c],a[d+1]=i[c+1],a[d+2]=i[c+2],a[d+3]=r[u+2]+(r[u+3]-r[u+2])*Math.sqrt(h),o[d]=h,o[d+1]=f,o[d+2]=this.seme[l],o[d+3]=r[u+5]}this.aPos.needsUpdate=this.aDat.needsUpdate=this.aCol.needsUpdate=!0,this.mesh.geometry.instanceCount=this.limite}svuota(){for(let t=od;t<this.max;t++)this.k[t*6]=1e6}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}},cd=class{constructor(t){let i=new Float32Array(3360);for(let c=0;c<420;c++){let u=Math.random(),d=Math.random(),h=Math.random();for(let f=0;f<2;f++)i.set([u,d,h,f],(c*2+f)*4)}let n=new Ft;n.setAttribute("position",new Ot(new Float32Array(420*6),3)),n.setAttribute("aP",new Ot(i,4)),this.uP={uVel:{value:new C(0,-9,60)},uForza:{value:0}},this.pioggia=new Ri(n,new ae({uniforms:Kt({uTempo:t.uTempo,uAmb:t.uAmb,uLampo:t.uLampo,uColSole:t.uColSole},this.uP),transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP; uniform float uTempo; uniform vec3 uVel; varying float vA;
        void main(){ vec3 B = vec3(46.0, 30.0, 70.0); vec3 p = mod(aP.xyz * B + uVel * uTempo - cameraPosition, B) - B * 0.5 + cameraPosition;
          p += normalize(uVel) * aP.w * 2.3; vA = (1.0 - aP.w) * smoothstep(1.5, 6.0, distance(p, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 uAmb, uLampo, uColSole; uniform float uForza; varying float vA;
        void main(){ gl_FragColor = vec4(uAmb * 1.5 + uColSole * 0.25 + uLampo * 0.6, vA * 0.34 * uForza);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.pioggia.material.defines={},this.pioggia.frustumCulled=!1,this.pioggia.renderOrder=13,this.pioggia.visible=!1,this.NS=26,this.NR=4;let r=this.NS*2*(1+this.NR),a=[];for(let c=0;c<=this.NR;c++)for(let u=0;u<this.NS-1;u++){let d=(c*this.NS+u)*2;a.push(d,d+1,d+2,d+2,d+1,d+3)}let o=new Ft;o.setAttribute("position",new Ot(new Float32Array(r*3),3).setUsage(Un)),o.setIndex(a);let l=new Float32Array(r*2);for(let c=0;c<r;c++)l[c*2]=c%2?1:-1,l[c*2+1]=c<this.NS*2?1:.45*(1-(c>>1)%this.NS/this.NS);o.setAttribute("aL",new Ot(l,2)),this.uS={uA:{value:0}},this.saetta=new Yt(o,new ae({uniforms:this.uS,transparent:!0,depthWrite:!1,blending:_a,side:Ve,vertexShader:"attribute vec2 aL; varying vec2 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uA; varying vec2 vL; void main(){ float d = abs(vL.x); gl_FragColor = vec4((vec3(1.0) * smoothstep(0.20, 0.06, d) * 1.5 + vec3(0.42, 0.58, 1.0) * pow(1.0 - d, 3.0) * 0.42) * uA * vL.y, 1.0); }"})),this.saetta.frustumCulled=!1,this.saetta.renderOrder=7,this.saetta.visible=!1,this.forza=0,this.t=0,this.attesa=5}colpo(t,e,i){let n=this.saetta.geometry.attributes.position.array,r=Math.atan2(i.x-t.x,i.z-t.z)+(Math.random()<.5?-1:1)*(.16+Math.random()*.34),a=4200+Math.random()*3e3,o=t.x+Math.sin(r)*a,l=t.z+Math.cos(r)*a,c=Math.cos(r),u=-Math.sin(r),d=0,h=(f,p,v,g,m,_)=>{for(let y=0;y<this.NS;y++){let M=y/(this.NS-1),b=_*(1-M*(f?.95:.4)),S=(f*this.NS+y)*6,x=m/this.NS*(.6+Math.random()*.8),T=(Math.random()-.5+g)*m/this.NS*1.5;p+=T,v-=x;let I=Math.hypot(T,x)||1,A=b*x/I,U=b*T/I;if(n[S]=o+c*(p-A),n[S+1]=v-U,n[S+2]=l+u*(p-A),n[S+3]=o+c*(p+A),n[S+4]=v+U,n[S+5]=l+u*(p+A),!f&&y===5+d*4&&d<this.NR){let O=p,N=v;d++,jg[d]=O,tv[d]=N}}};h(0,0,1500,0,1500+Math.min(e,1600),34);for(let f=1;f<=this.NR;f++)h(f,jg[f],tv[f],(f%2?1:-1)*.45,900,20);this.saetta.geometry.attributes.position.needsUpdate=!0,this.t=0,this.attiva=!0}aggiorna(t,e){if(!this.attiva)return;this.t+=t;let i=this.t,n=i<.07?1:i<.13?.15:i<.22?.9:Math.max(0,.7-(i-.22)*2.2);e.setRGB(n*.55,n*.66,n*.95,ki),this.saetta.visible=i<.42,this.uS.uA.value=Math.min(1,n*1.3),i>.6&&(this.attiva=!1,e.setRGB(0,0,0))}distruggi(){for(let t of[this.pioggia,this.saetta])t.geometry.dispose(),t.material.dispose()}},jg=[0,0,0,0,0,0],tv=[0,0,0,0,0,0];var ge=(s,t,e,i)=>s.set(t,e,i),nn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),iv={inseguimento:{d:10,attacco:.12,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-15+9*r,8.6-1.6*r,47-4*r),ge(n,1.2,.6,-9),39}},coda:{d:8,attacco:.25,f(s,t,e,i,n){let r=s/t;return ge(i,17-5*r,4.5+2*r,41),ge(n,-1,.6,-6),40}},ala:{d:9,attacco:.9,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-11.2+1.2*r,3.3,15.5-2.5*r),ge(n,-3.6,-.4,-5.5),44}},picchiata:{d:10,attacco:.15,fx:.1,fy:.02,f(s,t,e,i,n){let r=nn(s/t),a=2.55-.5*r;return ge(i,Math.sin(a)*36,30-7*r,-Math.cos(a)*38),ge(n,0,0,-1),40}},frontale:{d:9,attacco:.1,tele:4.2,f(s,t,e,i,n){let r=s/t;return ge(i,-17+9*r,5.5-2.5*r,-50),ge(n,0,.3,0),40}},panorama:{d:12,attacco:.05,tele:1,fx:.2,fy:.16,f(s,t,e,i,n){let r=2.62+.035*s;return ge(i,-Math.sin(r)*64,15-.4*s,-Math.cos(r)*64),ge(n,0,0,-6),38}},seguito:{d:8,attacco:.1,tele:3.4,f(s,t,e,i,n){let r=s/t;return ge(i,-9+20*r,9.5,50),ge(n,0,.8,-2),36}},muso:{d:9,attacco:.8,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-6.6+2.8*r,1.9-.3*r,-25.2),ge(n,-.25,.55,-13.5),30}},finestrini:{d:9,attacco:.9,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-9.6,1.1,-7.2+2.6*r),ge(n,-1.9,.5,-6.6+2.6*r),33}},davanti:{d:9,attacco:.15,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-31+7*r,7.5-4*r,-40+3*r),ge(n,0,.3,-1.5),37}},fianco:{d:9,attacco:.1,f(s,t,e,i,n){let r=s/t;return ge(i,-56,5.5-3*r,9-12*r),ge(n,0,1,1.5),37}},passaggio:{d:7,attacco:0,f(s,t,e,i,n){let r=s/t,a=-95+205*r;return ge(i,-21,-5.5+3*r,a),ge(n,0,.4,Math.max(-6,Math.min(10,a*.3))),46-10*Math.abs(r*2-1)}},sotto:{d:7,attacco:.2,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-19,-9.5,-21+7*r),ge(n,0,-.5,0),48}},avaria:{d:9,attacco:.15,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-37+4*r,3.5-2*r,-20+12*r),ge(n,.5,-.2,2.5),42}},vetrina:{d:1e9,attacco:.1,fx:.4,fy:-.5,f(s,t,e,i,n){let r=-2.32+Math.sin(s*.05)*.42;return ge(i,Math.sin(r)*84,9+Math.sin(s*.037)*5,Math.cos(r)*84),ge(n,0,.8,1),36}},motore:{d:6,attacco:.85,f(s,t,e,i,n){let r=nn(s/t);return ge(i,-15.5+1.5*r,.6,-13.5+2*r),ge(n,-4.6,-1.5,-1.5),42}},avanti:{d:9,attacco:.3,f(s,t,e,i,n){return ge(i,-7,9.5,46),ge(n,-1,1.5,-40),46}},pista:{d:14,attacco:.06,f(s,t,e,i,n){let r=nn(e.avvicina);return ge(i,-2.5+2*r,12.5-3.5*r,53-7*r),ge(n,0,-2.5+1*r,-70),40}},rullaggio:{d:60,attacco:0,f(s,t,e,i,n){let r=nn(s/9);return ge(i,-25+2*r,-2.7+2.6*r,-33+60*r),ge(n,0,-.1,2-4*r),44}},decolla:{d:60,attacco:0,f(s,t,e,i,n){let r=nn(s/7);return ge(i,-27+3*r,-2.95+1.2*r,-33+64*r),ge(n,0,-.1,-1),44-4*r}},mare:{d:1e9,attacco:0,f(s,t,e,i,n){let r=-2.15+s*.035;return ge(i,Math.sin(r)*37,5.2+Math.sin(s*.2),Math.cos(r)*37-2),ge(n,0,.6,-1),44}}},nv=["panorama","ala","frontale","picchiata","passaggio","seguito","muso","inseguimento","finestrini","davanti","sotto","fianco"],dd=class{constructor(t){this.cam=t,this.t=0,this.i=0,this.nome="davanti",this.p=new C,this.m=new C,this.q=new He,this.qi=new He,this.sc=0,this.spinta=0,this.fissa=null,this.dopo=null,this.rumore=0,this.su=new C,this.rit=new C,this.quad=0,this.fx=.07,this.fy=.045,this.fov=40,this.larga=1}taglia(t,e){this.fissa&&(t=this.fissa),!(this.nome===t&&!e)&&(this.nome=t,this.t=0,this.cambia=!0,this.stacco=!0)}scossa(t){this.sc=Math.min(1.6,Math.max(this.sc,t))}ok(){this.spinta=1}prossima(){this.i=(this.i+1)%nv.length,this.taglia(nv[this.i],!0)}aggiorna(t,e,i){let n=iv[this.nome];this.t+=t,this.rumore+=t,this.t>n.d&&!this.fissa&&!e.sequenza&&!e.emergenza&&this.prossima();let r=iv[this.nome],a=r.f(Math.min(this.t,r.d),r.d,e,this.p,this.m),o=r.attacco>.5?1.15:r.tele||1.5;this.p.sub(this.m).multiplyScalar(o*.93).add(this.m);let l=2*Math.atan(Math.tan(a*.00872665)/o)*57.29578;this.qi.identity().slerp(i.quaternion,r.attacco);let c=.55+.45*r.attacco;this.p.applyQuaternion(this.qi).addScaledVector(i.position,c),this.m.applyQuaternion(this.qi).addScaledVector(i.position,c),this.larga>1&&this.p.sub(this.m).multiplyScalar(this.larga).add(this.m),this.sc*=Math.exp(-t*2.2),this.spinta*=Math.exp(-t*1.5);let u=this.rumore,d=(this.sc+e.scossa)*(.15+.011*this.p.distanceTo(this.m)),h=this.p.distanceTo(this.m),f=h*.0032*(e.sequenza?1.35:1);this.cambia?this.rit.copy(i.position):this.rit.lerp(i.position,1-Math.exp(-t*2.4)),this.m.addScaledVector(i.position,-.6).addScaledVector(this.rit,.6),this.m.x+=f*(Math.sin(u*2.13)*.9+Math.sin(u*4.71+1.3)*.45+Math.sin(u*9.7+.4)*.16),this.m.y+=f*(Math.sin(u*1.87+2.1)*.8+Math.sin(u*5.33)*.4+Math.sin(u*11.3+2)*.14),this.p.x+=Math.sin(u*.7)*.1+(Math.sin(u*31)+Math.sin(u*47.3))*.13*d,this.p.y+=Math.sin(u*.53+1)*.08+(Math.sin(u*37.1+2)+Math.sin(u*53))*.16*d,this.m.x+=Math.sin(u*29+4)*.1*d,this.m.y+=Math.sin(u*41+1)*.13*d,e.suolo!==null&&this.p.y<e.suolo+1.3&&(this.p.y=e.suolo+1.3);let p=this.cam;p.position.copy(this.p),this.su.set(Math.sin(u*.31)*.006+Math.sin(u*33)*.01*d,1,0).applyQuaternion(this.qi.slerp(i.quaternion,0)),p.up.copy(this.su),p.lookAt(this.m);let v=l*(1-this.spinta*.05)*(e.emergenza==="turbolenza"?1.04:1);(Math.abs(v-p.fov)>.001||this.cambia)&&(p.fov=v,this.cambia=!1,p.updateProjectionMatrix(),p.projectionMatrix.elements[8]-=r.fx===void 0?this.fx:r.fx,p.projectionMatrix.elements[9]-=r.fy===void 0?this.fy:r.fy,p.projectionMatrixInverse.copy(p.projectionMatrix).invert())}};var db="varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fd=class{constructor(t){this.R=t,this.rt=null,this.copia=null,this.w=this.h=0;let e=this.geo=new Ft;e.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.scena=new Si,this.cam=new Xi,this.quadro=new Yt(e),this.quadro.frustumCulled=!1,this.scena.add(this.quadro);let i={depthTest:!1,depthWrite:!1,vertexShader:db,toneMapped:!1};this.marcia=new ae(Me(Kt({},i),{defines:{PASSI:14},uniforms:{uT:{value:null},uZ:{value:null},uS:{value:new Q},uEsp:{value:1},uSeme:{value:0}},fragmentShader:`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec2 uS; uniform float uEsp, uSeme;
        void main(){ vec2 d = (uS - vU) * 0.9 / float(PASSI); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uSeme * 5.588, vec2(0.06711056, 0.00583715)))), s = 0.0, p = 1.0; vec2 u = vU + d * j;
          for (int i = 0; i < PASSI; i++) { vec2 q = clamp(u, 0.001, 0.999); float c = step(0.99995, texture2D(uZ, q).r); vec3 t = texture2D(uT, q).rgb * uEsp; s += p * c * smoothstep(0.75, 2.6, dot(t, vec3(0.3, 0.55, 0.15))); p *= 0.94; u += d; }
          gl_FragColor = vec4(vec3(s / float(PASSI) * 1.5), 1.0); }`})),this.somma=new ae(Me(Kt({},i),{transparent:!0,blending:Pi,blendSrc:ii,blendDst:vl,uniforms:{uT:{value:null},uP:{value:new Q},uC:{value:new ht}},fragmentShader:"varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform vec3 uC; void main(){ float a = texture2D(uT, vU).r * 0.4 + 0.15 * (texture2D(uT, vU + uP).r + texture2D(uT, vU - uP).r + texture2D(uT, vU + uP * vec2(1.0, -1.0)).r + texture2D(uT, vU + uP * vec2(-1.0, 1.0)).r); gl_FragColor = vec4(uC * a, 1.0); }"})),this.vetro=new ae(Me(Kt({},i),{uniforms:{uT:{value:null},uZ:{value:null},uM:{value:[new fe,new fe]},uMz:{value:new fe},uCalore:{value:0},uGocce:{value:0},uTempo:{value:0},uAsp:{value:1.78},uPiani:{value:new Q}},fragmentShader:`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec4 uM[2], uMz; uniform float uCalore, uGocce, uTempo, uAsp; uniform vec2 uPiani;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        vec3 goccia(vec2 u, float n, float soglia){ // xy = spostamento, z = copertura
          vec2 g = u * n, c = floor(g); float per = 5.0 + 7.0 * h(c + 3.0), t = uTempo / per + h(c + 9.0), k = floor(t), e = fract(t); float s = h(c + k * 17.0); if (s > soglia) return vec3(0.0);
          float r = (0.05 + 0.08 * h(c + k + 1.0)) * smoothstep(0.0, 0.04, e) * smoothstep(1.0, 0.75, e); vec2 q = (fract(g) - vec2(0.5) - (vec2(h(c + k + 5.0), h(c + k + 7.0)) - 0.5) * 0.3) / max(r, 0.001); q.y *= 0.85; float d = length(q);
          return vec3(-q * (0.05 + 0.07 * d * d), smoothstep(1.0, 0.70, d)); }          // lente: il mondo dentro la goccia \xE8 capovolto
        void main(){ vec2 sp = vec2(0.0); float a = 0.0, luce = 1.0;
          if (uCalore > 0.01) { float z = texture2D(uZ, vU).r; z = uPiani.x * uPiani.y / (uPiani.y - z * (uPiani.y - uPiani.x));
            for (int i = 0; i < 2; i++) { vec2 A = uM[i].xy, B = uM[i].zw, k = vec2(uAsp, 1.0), ab = (B - A) * k, p = (vU - A) * k; float q = clamp(dot(p, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0), r = uMz[i] * (0.55 + 1.3 * q), m = smoothstep(r, r * 0.2, length(p - ab * q)) * (1.0 - q * q) * smoothstep(uMz[i + 2] + 14.0, uMz[i + 2] + 30.0, z) * uCalore;
              float n = vU.x * uAsp / uMz[i], w = vU.y / uMz[i]; sp += m * uMz[i] * 0.045 * vec2(sin(w * 5.1 + n * 2.3 - uTempo * 31.0) + 0.6 * sin(w * 11.7 - uTempo * 47.0), sin(n * 4.3 - uTempo * 37.0) + 0.6 * sin(n * 9.1 + w * 6.0 - uTempo * 53.0)); a = max(a, smoothstep(0.0, 0.05, m)); } }
          if (uGocce > 0.01) { vec2 u = vU * vec2(uAsp, 1.0); vec3 g = goccia(u, 11.0, 0.035 * uGocce), g2 = goccia(u + 0.37, 23.0, 0.045 * uGocce); if (g2.z > g.z) g = g2; sp = mix(sp, g.xy, g.z); 
            luce = mix(1.0, 1.22 + 2.2 * max(g.y, 0.0), g.z); a = max(a, g.z); }
          if (a < 0.004) discard; gl_FragColor = vec4(texture2D(uT, clamp(vU + sp, 0.002, 0.998)).rgb * luce, 1.0); }`})),this.v=new C}misura(t,e,i){this.w=t,this.h=e,this.marcia.defines.PASSI=i==="alto"?26:14,this.marcia.needsUpdate=!0;let n=Math.max(32,t>>2),r=Math.max(18,e>>2);this.rt?this.rt.setSize(n,r):this.rt=new Le(n,r,{depthBuffer:!1,minFilter:le,magFilter:le}),this.somma.uniforms.uP.value.set(1.2/n,1.2/r),this.copia&&this.copia.dispose(),this.copia=new ta(t,e),this.copia.format=ba,this.copia.internalFormat="RGB8",this.copia.minFilter=this.copia.magFilter=le}passa(t,e){this.quadro.material=t,this.R.setRenderTarget(e),this.R.render(this.scena,this.cam)}disegna(t,e,i,{raggi:n,tinta:r,calore:a,motori:o,getto:l,gocce:c}){if(!this.rt||!t||!t.depthTexture)return;let u=this.R,d=u.autoClear;if(u.autoClear=!1,n>.01){let h=this.v.copy(i.uSole.value).multiplyScalar(1e4).add(e.position).project(e),f=h.x*.5+.5,p=h.y*.5+.5,v=Math.max(0,Math.abs(f-.5)-.5,Math.abs(p-.5)-.5),g=n*Math.max(0,1-v*2.2);if(h.z<1&&g>.01){let m=this.marcia.uniforms;m.uT.value=t.texture,m.uZ.value=t.depthTexture,m.uS.value.set(f,p),m.uEsp.value=u.toneMappingExposure,m.uSeme.value=Math.floor(i.uTempo.value*60)%64,this.passa(this.marcia,this.rt),this.somma.uniforms.uT.value=this.rt.texture,this.somma.uniforms.uC.value.copy(r).multiplyScalar(g),this.passa(this.somma,null)}}if(a>.01||c>.01){let h=this.vetro.uniforms;if(h.uCalore.value=a,h.uGocce.value=c,h.uTempo.value=i.uTempo.value%1e3,h.uAsp.value=this.w/this.h,h.uPiani.value.set(e.near,e.far),h.uZ.value=t.depthTexture,h.uT.value=this.copia,a>.01)for(let f=0;f<2;f++){let p=this.v.copy(o[f]),v=-p.applyMatrix4(e.matrixWorldInverse).z;p.copy(o[f]).project(e),h.uM.value[f].x=p.x*.5+.5,h.uM.value[f].y=p.y*.5+.5,p.copy(o[f]).addScaledVector(l,13).project(e),h.uM.value[f].z=p.x*.5+.5,h.uM.value[f].w=p.y*.5+.5,h.uMz.value.setComponent(f,v>2?1.1*e.projectionMatrix.elements[5]*.5/v:1e-5),h.uMz.value.setComponent(f+2,v)}u.setRenderTarget(null),u.copyFramebufferToTexture(this.copia),this.passa(this.vetro,null)}u.autoClear=d}distruggi(){this.rt&&this.rt.dispose(),this.copia&&this.copia.dispose(),this.geo.dispose();for(let t of[this.marcia,this.somma,this.vetro])t.dispose();this.rt=this.copia=null}};var fb="varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",pd=class{constructor(t,e){this.R=e,this.U=t,this.attivo=!1,this.pronto=!1,this.rt=null,this.k=0,this.w=640,this.h=360,this.fot=0;let i=new Ft;i.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.u={uVuoto:{value:0},uRumore:{value:null},uInv:{value:new Ht},uCam:{value:new C},uScorriN:{value:new C},uBase:{value:1e3},uSpes:{value:1300},uCoperta:{value:.5},uFot:{value:0},uStoria:{value:null},uPrima:{value:new Ht},uPeso:{value:0},uTinta:{value:1},uTerraY:{value:-1500}},this.mat=new ae({uniforms:Kt(Kt({},t),this.u),depthTest:!1,depthWrite:!1,vertexShader:fb,fragmentShader:Ye+`
        precision highp sampler3D;
        uniform sampler3D uRumore; uniform sampler2D uStoria; uniform mat4 uInv, uPrima; uniform vec3 uCam, uScorriN; uniform float uVuoto, uBase, uSpes, uCoperta, uFot, uPeso, uTinta, uTerraY; varying vec2 vU;
        float liscia(vec3 p);
        float copre(vec2 m){ float a = liscia(vec3(m / 21000.0, 0.13)), b = liscia(vec3(m.yx / 8300.0, 0.61)); return smoothstep(0.62 - uCoperta * 0.50, 1.00 - uCoperta * 0.42, a * 0.6 + b * 0.5); }
        // lettura con passo addolcito: la grana da 64 celle non lascia righe n\xE9 griglie
        float liscia(vec3 p){ p = p * 64.0 - 0.5; vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return texture(uRumore, (i + f + 0.5) / 64.0).r; }
        float rim(float v, float a){ return clamp((v - a) / max(1.0 - a, 0.001), 0.0, 1.0); }
        // forma: la copertura decide anche quanto sale la torre; il rumore scava dai bordi, mai dal cuore
        float densita(vec3 p, float fine){
          float h = (p.y - uBase) / uSpes; if (h < 0.0 || h > 1.0) return 0.0; vec3 q = p + uScorriN; h -= 0.10 * texture(uRumore, q / 1700.0).g; if (h < 0.0) return 0.0; q.x += h * 260.0;
          float c = copre(q.xz) * smoothstep(uVuoto, uVuoto * 2.4 + 1.0, length(p.xz - uCam.xz)); if (c < 0.01) return 0.0;
          float alto = 0.16 + 0.84 * c, y = h / alto; if (y > 1.0) return 0.0;
          float prof = smoothstep(0.0, 0.10, h) * (1.0 - y * y * y) * (0.55 + 0.45 * c);
          vec3 q2 = vec3(0.8 * q.x + 0.6 * q.z, q.y, 0.8 * q.z - 0.6 * q.x); float f = liscia(q2 / 2900.0) * 0.62 + liscia(q2.zxy / 1130.0 + 0.37) * 0.38, cp = clamp(c * 1.7, 0.0, 1.0) * prof;
          float d = rim(f, 1.0 - cp * 0.92) ; if (d <= 0.0) return 0.0;
          if (fine > 0.01) { float w = texture(uRumore, q / 610.0).g * 0.62 + texture(uRumore, q.yzx / 233.0).g * 0.38; d = rim(d, (1.0 - w) * 0.55 * fine * (1.0 - d)); }
          return min(d * 2.6, 1.0);
        }
        float hg(float c, float g){ float a = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (a * sqrt(a)) * 0.0796; }
        void main(){
          vec4 v = uInv * vec4(vU, 1.0, 1.0); vec3 D = normalize(v.xyz / v.w - uCam);
          float yA = (uBase - uCam.y) / D.y, yB = (uBase + uSpes - uCam.y) / D.y; float t0 = max(min(yA, yB), 0.0), t1 = min(max(yA, yB), 26000.0);
          bool dentro = uCam.y > uBase && uCam.y < uBase + uSpes; if (dentro) t0 = 0.0;
          if (D.y < 0.0) t1 = min(t1, (uTerraY - uCam.y) / D.y);
          t0 = max(t0, 90.0); vec3 L = vec3(0.0); float T = 1.0, dist = 0.0, pesoD = 0.0;
          if (t1 > t0) {
            float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + 0.61803399 * mod(uFot, 64.0));
            float cs = dot(D, uSole), fase = mix(hg(cs, 0.72), hg(cs, -0.22), 0.55) * 1.0, faseM = mix(hg(cs, 0.35), 0.0796, 0.5);
            float passo = clamp((t1 - t0) / 150.0, 20.0, 80.0), t = t0 + passo * jit;
            vec3 cA = uAmb * 1.05 + uLampo * 1.1, cB = uAmb * 0.42 + uLampo * 0.5;
            for (int i = 0; i < 150; i++) {
              if (t > t1 || T < 0.02) break; vec3 p = uCam + D * t; float d = densita(p, smoothstep(15000.0, 5000.0, t));
              if (d > 0.004) {
                float od = 0.0, s = 45.0 + 40.0 * fract(jit * 7.13); vec3 q = p; for (int j = 0; j < 4; j++) { q += uSole * s; od += densita(q, j < 1 ? 1.0 : 0.0) * s; s *= 1.9; }
                float e = od * 0.030, beer = exp(-e), polv = 1.0 - exp(-d * 9.0 - 0.35);
                float sole = (beer * fase * 1.25 + exp(-e * 0.28) * faseM * 1.05 + exp(-e * 0.09) * 0.0796 * 0.26) * mix(polv, 1.0, 0.35) * 1.35;
                float h = clamp((p.y - uBase) / uSpes, 0.0, 1.0); vec3 S = uColSole * sole * uTinta + mix(cB, cA, sqrt(h)) * mix(0.95, 0.42, d);
                float k = exp(-d * 0.030 * passo); S = conAria(S, D, t); L += T * (1.0 - k) * S; dist += T * (1.0 - k) * t; pesoD += T * (1.0 - k); T *= k; t += passo;
              } else t += passo * 2.1;
              passo = max(passo, t * 0.0095);
            }
          }
          float a = min((1.0 - T) / 0.975, 1.0) * smoothstep(23000.0, 11000.0, pesoD > 0.0 ? dist / pesoD : 0.0); L *= a / max(1.0 - T, 1e-3);
          vec4 ora = vec4(L, a); float dd = pesoD > 0.01 ? dist / pesoD : 9000.0;
          vec4 pr = uPrima * vec4(uCam + D * dd, 1.0); vec2 su = pr.xy / pr.w * 0.5 + 0.5; float k = uPeso * step(0.0, pr.w) * step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
          gl_FragColor = mix(ora, texture2D(uStoria, su), k);
        }`}),this.scena=new Si;let n=new Yt(i,this.mat);n.frustumCulled=!1,this.scena.add(n),this.camera=new Xi,this.uq={uT:{value:null},uPx:{value:new Q(1/640,1/360)},uZ:{value:.99}},this.quadro=new Yt(i,new ae({uniforms:this.uq,transparent:!0,depthWrite:!1,blending:Pi,blendSrc:ii,blendDst:es,vertexShader:"uniform float uZ; varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, uZ, 1.0); }",fragmentShader:`uniform sampler2D uT; uniform vec2 uPx; varying vec2 vU; void main(){
        vec4 c = texture2D(uT, vU) * 0.20; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708 + 0.42; vec2 o = vec2(cos(a), sin(a)); c += 0.13 * texture2D(uT, vU + uPx * o) + 0.07 * texture2D(uT, vU + uPx * 2.1 * vec2(o.x - o.y, o.x + o.y) * 0.7071); }
        if (c.a < 0.003) discard; gl_FragColor = vec4(c.rgb / c.a, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`})),this.quadro.frustumCulled=!1,this.quadro.renderOrder=7,this.quadro.visible=!1,this.vp=new Ht,this.scorriP=new C,this.pos=new C}async prepara(t){if(this.pronto)return;let e=await t.scarica("rumore3d.webp"),i=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let a=r.getImageData(0,0,512,512).data,o=new Uint8Array(4096*64*2);for(let c=0;c<64;c++)for(let u=0;u<64;u++)for(let d=0;d<64;d++){let h=(((c>>3)*64+u)*512+(c&7)*64+d)*4,f=(c*4096+u*64+d)*2;o[f]=a[h],o[f+1]=a[h+1]}let l=new Xn(o,64,64,64);l.format=xn,l.type=mi,l.minFilter=l.magFilter=le,l.wrapS=l.wrapT=l.wrapR=Ji,l.unpackAlignment=1,l.needsUpdate=!0,this.u.uRumore.value=l,this.pronto=!0,this.attiva(this.attivo),this.misura(this.W||1280,this.H||720),this.attivo&&this.R.compile(this.scena,this.camera)}attiva(t){this.attivo=t,this.quadro.visible=t&&this.pronto,!t&&this.rt?(this.rt.forEach(e=>e.dispose()),this.rt=null):t&&this.pronto&&this.misura(this.W||1280,this.H||720)}misura(t,e){if(this.W=t,this.H=e,!this.attivo||!this.pronto)return;let i=Math.max(32,Math.round(t/2.1)),n=Math.max(18,Math.round(e/2.1));this.rt?this.rt.forEach(r=>r.setSize(i,n)):this.rt=[0,1].map(()=>new Le(i,n,{type:We,depthBuffer:!1,minFilter:le,magFilter:le})),this.uq.uPx.value.set(1/i,1/n),this.fresco=!0}imposta(t){this.u.uCoperta.value=t.nubi.coperta,this.u.uTinta.value=t.nubi.tinta,this.u.uSpes.value=t.nubi.spes||1300,this.u.uVuoto.value=t.nubi.vuoto||0,this.fresco=!0}taglio(){this.fresco=!0}aggiorna(t,e,i,n,r){if(!this.quadro.visible)return;let a=this.u;a.uBase.value=r-150-i,a.uTerraY.value=-i,a.uScorriN.value.set(n.x,i,n.y)}disegna(t){if(!this.quadro.visible||!this.rt)return;let e=this.u,i=this.R,n=this.rt[this.k],r=this.rt[1-this.k];this.k=1-this.k,e.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),e.uCam.value.copy(t.position),this.pos.copy(e.uScorriN.value).sub(this.scorriP),e.uPrima.value.copy(this.vp).multiply(pb.makeTranslation(this.pos.x,this.pos.y,this.pos.z)),this.scorriP.copy(e.uScorriN.value),this.visti=this.fresco?0:Math.min(this.visti+1,14),e.uPeso.value=this.visti/(this.visti+1),e.uStoria.value=n.texture,e.uFot.value=this.fot++,this.fresco=!1;let a=i.getRenderTarget();i.setRenderTarget(r),i.render(this.scena,this.camera),i.setRenderTarget(a),this.uq.uT.value=r.texture,this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let o=t.projectionMatrix.elements;this.uq.uZ.value=(-260*o[10]+o[14])/260}distruggi(){this.rt&&this.rt.forEach(t=>t.dispose()),this.u.uRumore.value&&this.u.uRumore.value.dispose(),this.mat.dispose(),this.quadro.material.dispose(),this.quadro.geometry.dispose()}},pb=new Ht;var za=48,sv=1400,md=class{constructor(t,e){let i=new Float32Array((za+1)*4*3),n=[];for(let a=0;a<2;a++)for(let o=0;o<=za;o++)for(let l=0;l<2;l++){let c=(a*(za+1)+o)*2+l;i[c*3]=a?1:-1,i[c*3+1]=l?1:-1,i[c*3+2]=Math.pow(o/za,2.2)}for(let a=0;a<2;a++)for(let o=0;o<za;o++){let l=(a*(za+1)+o)*2;n.push(l,l+1,l+2,l+2,l+1,l+3)}let r=new Ft;r.setAttribute("position",new Ot(i,3)),r.setIndex(n),this.u={uForza:{value:1}},this.mesh=new Yt(r,new ae({uniforms:Me(Kt(Kt({},t),this.u),{uRumori:e.rumori}),transparent:!0,depthWrite:!1,side:Ve,vertexShader:`uniform float uTempo; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = position.z * ${sv}.0; vec3 p = (modelMatrix * vec4(position.x * 4.9, -1.6, 9.0, 1.0)).xyz; p.z += z; p.y += sin(z * 0.011 - uTempo * 0.8) * z * 0.0022;
          float w = 0.55 + 7.5 * (1.0 - exp(-z / 260.0)); vec3 v = normalize(p - cameraPosition), s = normalize(cross(vec3(0.0, 0.0, 1.0), v));
          vS = vec2(z, position.y); vLato = position.x; vP = p + s * position.y * w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Ye+`uniform float uTempo, uForza; uniform sampler2D uRumori; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = vS.x - uTempo * 90.0, r = texture2D(uRumori, vec2(z / 95.0, vS.y * 0.11 + vLato * 0.3)).b, r2 = texture2D(uRumori, vec2(z / 31.0, vS.y * 0.23 - vLato * 0.2)).b;
          float e = abs(vS.y) + (r - 0.5) * 0.75 + (r2 - 0.5) * 0.35, a = smoothstep(0.95, 0.15, e) * smoothstep(0.0, 26.0, vS.x) * smoothstep(${sv}.0, 500.0, vS.x) * 0.62 * uForza;
          vec3 D = vP - cameraPosition; float d = length(D); D /= d; a *= smoothstep(3.0, 14.0, d); if (a < 0.004) discard;
          float cs = max(dot(D, uSole), 0.0); vec3 c = uColSole * (0.16 + 0.9 * pow(cs, 8.0)) * (0.72 + 0.28 * (1.0 - abs(vS.y))) + uAmb * 0.85;
          gl_FragColor = vec4(conAria(c, D, d), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1}distruggi(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Lp={basso:{righe:540,ombre:!1,particelle:90},medio:{righe:720,ombre:!0,particelle:190},alto:{righe:1080,ombre:!0,particelle:260}},Pp=["basso","medio","alto"],Ip=[1,.85,.72,.6],gd=class{constructor({scegli:t,cambia:e,scala:i}){this.cambia=e,this.suScala=i,this.fps=60,this.auto=t==="auto",this.i=this.auto?0:Math.max(0,Pp.indexOf(t)),this.s=0,this.tetto=2,this.meta=!1,this.n=0,this.t=0,this.lenti=0,this.attesa=800,this.occupato=!1,this.buone=0}scegli(t){this.auto=t==="auto",this.tetto=2,this.meta=!1,this.s=0,this.suScala(1),this.vai(this.auto?0:Math.max(0,Pp.indexOf(t)))}async vai(t){this.occupato=!0,this.i=t;try{await this.cambia(Pp[t])}finally{this.occupato=!1,this.riparti()}}riparti(){this.n=this.t=this.lenti=0,this.attesa=800}misura(t){if(t>1e3){this.riparti();return}if(this.fps+=(1e3/Math.max(t,4)-this.fps)*.06,this.attesa>0){this.attesa-=t;return}if(this.n++,this.t+=t,t>40&&this.lenti++,this.t<3e3||this.occupato)return;let e=this.n*1e3/this.t,i=this.lenti/this.n;if(this.n=this.t=this.lenti=0,e<27.5||i>.25&&!this.meta){this.buone=0,this.auto&&this.i>0?(this.tetto=this.i-1,this.s=0,this.meta=!1,this.suScala(1),this.vai(this.i-1)):this.s<Ip.length-1&&(this.s++,this.meta=!1,this.suScala(Ip[this.s]),this.attesa=400);return}if(!this.meta&&e<50&&e>33){this.meta=!0,this.attesa=400;return}this.auto&&!this.meta&&e>54&&i<.03&&++this.buone>=(this.i===0?1:2)&&(this.buone=0,this.s>0?(this.s--,this.suScala(Ip[this.s]),this.attesa=400):this.i<this.tetto&&this.vai(this.i+1))}};pe.tonemapping_pars_fragment=pe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 pellicola(vec3 x){ x *= 0.72; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 CustomToneMapping(vec3 color){
  vec3 c = max(color * toneMappingExposure, 0.0); float m = max(c.r, max(c.g, max(c.b, 1e-4)));
  vec3 o = mix(pellicola(c), c / m * pellicola(vec3(m)).x, 0.42); float l = dot(o, vec3(0.2126, 0.7152, 0.0722));
  o = mix(vec3(l), o, 1.10); o *= mix(vec3(0.955, 1.005, 1.045), vec3(1.0), smoothstep(0.02, 0.45, l));
  return clamp(o, 0.0, 1.0);
}`);var ri=(s,t,e)=>Math.min(e,Math.max(t,s)),vd=s=>s-Math.floor(s),mb=[[1900,3200,2300],[2300,3600,2700],[3300,4100,3300],[1900,2900,3100],[1900,3100,2e3]];async function gb({canvas:s,qualita:t="auto",base:e="assets/volo/",onLivello:i=()=>{},debug:n=null}){let r=s.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!(n&&n.foto)});if(!r)throw new Error("WebGL 2 non disponibile");let a=new ac({canvas:s,context:r,antialias:!0});a.outputColorSpace=ke,a.toneMapping=n&&n.toni?Ti[n.toni]:Ma,a.shadowMap.type=Ts,a.info.autoReset=!1,a.setClearColor(8952234),n&&n.controlli||(a.debug.checkShaderErrors=!1);let o=new Si,l=new Be(40,16/9,.5,14e4),c=new Qh(e),u={uLut:{value:gi(120,150,190)},uSole:{value:new C(0,1,0)},uSoleH:{value:new Q(0,-1)},uColSole:{value:new ht(1,1,1)},uAmb:{value:new ht(1,1,1)},uNeb:{value:new C},uLampo:{value:new ht(0,0,0)},uTempo:{value:0},uScorri:{value:new Q}},d={rumori:{value:gi(128,110,128)},onde:{value:gi(128,128,128)},nubi:{value:gi(0,0,0)}},h=new Le(512,512,{depthBuffer:!1,minFilter:le,magFilter:le}),f={uSagoma:{value:h.texture},uSagomaM:{value:new Ht},uSagomaK:{value:0},uSagomaR:{value:1},uSpec:{value:null},uSpecM:{value:new Ht},uSpecK:{value:0},uBagnato:{value:0}},p=new jh(f),v=new Qn(-25,25,25,-25,1,400),g=kg(u,d);o.add(g);let m=new id(u,d,"basso",f);o.add(m.gruppo);let _=new sd(u,d);o.add(_.mesh);let y=new ad(u,d);y.radice=o,o.add(y.gruppo);let M=new ld(u,d);o.add(M.mesh);let b=new cd(u);o.add(b.pioggia,b.saetta);let S=new td(u,d,f);o.add(S.gruppo);let x=new ed(u,d);o.add(x.gruppo);let T=new md(u,d);y.gruppo.add(T.mesh);let I=new pd(u,a);o.add(I.quadro);let A=new dd(l),U=new Jh(a),O=new fd(a),N=new or(16777215,1);o.add(N,N.target),N.shadow.mapSize.set(1024,1024);let z=N.shadow.camera;z.left=z.bottom=-24,z.right=z.top=24,z.near=10,z.far=130,N.shadow.bias=-6e-4,N.shadow.normalBias=.05;let W=new rr(16777215,4210752,0);o.add(W);let Z={uA:{value:0},uC:{value:new ht(1,1,1)},uTv:{value:0},uRumori:d.rumori,uColSole:u.uColSole,uAmb:u.uAmb},G=new Yt(g.geometry,new ae({uniforms:Z,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float uA, uTv; uniform vec3 uC, uColSole, uAmb; uniform sampler2D uRumori; varying vec2 vU; void main(){
      // vapore che ci corre incontro: tre strati che si allargano dal punto di fuga
      float n = 0.0, m = 0.0; for (int i = 0; i < 3; i++) { float f = fract(uTv * 1.1 + float(i) / 3.0), p = 1.0 - abs(f * 2.0 - 1.0); vec2 q = (vU * vec2(1.78, 1.0) - vec2(0.15, 0.1)) * mix(0.34, 0.05, f) + float(i) * 0.37; n += p * (texture2D(uRumori, q).g * 0.7 + texture2D(uRumori, q * 3.3).b * 0.3); m += p * texture2D(uRumori, q + vec2(0.012, 0.02)).g; }
      n /= 1.5; m /= 1.5; vec3 c = uC * (0.72 + 0.30 * vU.y * 0.5 + 0.55 * (n - 0.45)) + uColSole * 0.16 * clamp((n * 0.7 - m * 0.55) * 2.0, -0.35, 0.8);
      gl_FragColor = vec4(max(c, uAmb * 0.3), smoothstep(0.0, 1.0, uA * 1.9 - 0.9 * (1.0 - smoothstep(0.25, 0.75, n))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));G.frustumCulled=!1,G.renderOrder=100,G.visible=!1,o.add(G);let $=new gr(a),Y=null,tt=new Si,ct=new ae({side:li,uniforms:Me(Kt({},u),{uTerraCol:{value:new ht},uTerraC:m.u.uTerraC,uQui:m.u.uPartenza,uRumori:d.rumori,uCop:{value:.5},uNt:{value:0}}),vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); }",fragmentShader:Ye+`uniform vec3 uTerraCol; uniform vec2 uQui; uniform sampler2D uTerraC, uRumori; uniform float uCop, uNt; varying vec3 vD; void main(){ vec3 d = normalize(vD);
      // nella luce d'ambiente ci sono anche le nuvole e il terreno vero della tratta: i riflessi sulla lamiera diventano credibili
      vec3 c = cieloDir(d); float cs = max(dot(d, uSole), 0.0); c += uColSole * (pow(cs, 60.0) * 0.02 + pow(cs, 900.0) * 1.5);
      if (d.y > 0.0) { vec2 q = d.xz / (d.y + 0.22) * 0.16; float n = texture2D(uRumori, q).g * 0.65 + texture2D(uRumori, q * 3.1).b * 0.35, k = smoothstep(0.70 - uCop * 0.35, 0.84 - uCop * 0.25, n) * smoothstep(0.0, 0.10, d.y) * (1.0 - 0.5 * d.y); c = mix(c, uColSole * (0.10 + 0.16 * smoothstep(0.5, 0.8, n) + 0.25 * pow(cs, 6.0)) + uAmb * 0.8, k * 0.85); }
      vec3 ter = uTerraCol; if (uNt < 0.5 && d.y < -0.02) { vec3 t = textureLod(uTerraC, uQui + d.xz / -d.y * 0.075, 3.5).rgb; ter = t * (uColSole * max(uSole.y, 0.05) * 0.3183 + uAmb); }
      c = mix(c, mix(cieloDir(vec3(d.x, 0.02, d.z)), ter, smoothstep(0.0, 0.5, -d.y)), smoothstep(0.03, -0.03, d.y)); gl_FragColor = vec4(c, 1.0); }`}),bt=new Yt(new Rn(10,24,16),ct);tt.add(bt);let X={fase:"lobby",quota:.7,danno:0,motore:!0,emergenza:null,allinea:0,avvicina:0,rollio:0,rpm:1,scossa:0,sequenza:null,suolo:null,t:0,seqT:0},R={q:.7,danno:0,roll:0,rollV:0,pitch:0,alt:1500,allinea:0,avv:0,salita:0,spinta:0,emT:0,emPrima:null,vel:190,pz:0,fumoR:0,fuocoR:0,lampT:4,veloT:-1,veloDur:1,veloFa:null,passaT:14,distPista:0,ruote:!1},rt=-1,Rt=0,Vt=null,lt=!0,Wt=!0,Se=!1,qt=0,ce=0,jt="basso",nt=1,xt=0,dt=0,Lt=!1,St=!1,ne=new Fi(0,0,0,"YXZ"),Xt=new C,re=new C,xe=new ht,Bt={},F={bari:[.13,.12,.08],foggia:[.16,.13,.08],gransasso:[.1,.1,.07],romagna:[.02,.018,.015],milano:[.08,.1,.06]},be={c:""};function de(B){let et=en[B];rt=B,Object.assign(Bt,et);let _t=Gg(et);Vt&&Vt.lut.dispose(),Vt=_t,u.uLut.value=_t.lut,u.uSole.value.copy(_t.sole),u.uSoleH.value.set(_t.sole.x,_t.sole.z).normalize(),et.notte&&(_t.coloreSole.r*=.56,_t.coloreSole.g*=.74,_t.coloreSole.b*=1.12),u.uColSole.value.copy(_t.coloreSole),u.uAmb.value.copy(_t.ambiente),u.uNeb.value.fromArray(et.neb),a.toneMappingExposure=et.esposizione,U.tinta(et.tinta),N.color.copy(_t.coloreSole),N.intensity=1;let Dt=F[et.terra];xe.setRGB(Dt[0],Dt[1],Dt[2],ki);let Jt=Math.max(_t.sole.y,.05);ct.uniforms.uTerraCol.value.setRGB(Dt[0]*(_t.coloreSole.r*Jt/Math.PI+_t.ambiente.r),Dt[1]*(_t.coloreSole.g*Jt/Math.PI+_t.ambiente.g),Dt[2]*(_t.coloreSole.b*Jt/Math.PI+_t.ambiente.b),ki),W.color.copy(_t.ambiente),et.sole[0]<12&&(W.color.r*=.74,W.color.g*=.95,W.color.b*=1.14),W.groundColor.copy(ct.uniforms.uTerraCol.value),W.intensity=Math.PI*(et.notte?.24:.45),g.material.uniforms.uCirri.value=et.cirri,Z.uC.value.copy(_t.ambiente).multiplyScalar(.9).lerp(it.copy(_t.coloreSole).multiplyScalar(.1),.5),m.imposta(et),m.cima.visible=!!(et.cime&&m.alpiPronte),_.semina(et,jt),I.imposta(et),R.nebbia=et.nebbia||0,b.pioggia.visible=!!et.pioggia,y.u.uNotteA.value=et.notte?.16:0,y.uF.uAcceso.value=(et.notte?1.9:.62)/et.esposizione,y.uF.uCabina.value.setRGB(1,.72,.4).multiplyScalar(et.notte?2.4:1),be.c!==Ee(B)&&k(B),ct.uniforms.uCop.value=et.mareNubi>1e3?.15:et.nubi.coperta,ct.uniforms.uNt.value=et.notte?1:0,f.uBagnato.value=et.bagnato||0,st()}let Ee=B=>en[B].terra+(ft()?"_p":""),ut=null,Ne=null,$t=()=>Ne||(Ne=c.quota("alpi_q.webp",-60,5e3).then(B=>{if(!lt)return B.dispose();m.maglia(ft()?160:320);let et=m.uC.uAlpi.value;m.uC.uAlpi.value=B,et.dispose(),m.alpiPronte=!0,m.cima.visible=!!Bt.cime}).catch(B=>{Ne=null,console.warn("scena: mancano le Alpi,",B.message)}));function te(B){let et=en[B],_t=Ee(B);if(ut&&ut.nome===_t)return ut.p;let Dt={value:null},Jt={value:null},he={value:null},E={ripeti:"specchio"},L=Promise.all([c.in(Dt,`sat_${_t}.webp`,Me(Kt({},E),{srgb:!et.notte,aniso:ft()?4:12})),c.in(Jt,`sat_${et.terra}_n.webp`,Me(Kt({},E),{ridotta:ft(),aniso:4})),c.quota(`sat_${et.terra}_q.webp`,-60,5e3).then(H=>{he.value=H}).catch(H=>console.warn("scena: manca la quota,",H.message)),et.cime&&$t()]).then(()=>{let H={c:Dt,n:Jt,q:he};return ut&&ut.nome===_t&&(ut.dati=H),H});return ut={nome:_t,p:L,dati:null},L}let P=B=>{let et=F[en[B].terra].map(_t=>Math.round(255*Math.pow(_t,.4545)));return{c:{value:gi(et[0],et[1],et[2],255,!en[B].notte)},n:{value:gi(128,128,0)},q:{value:gi(0,0,0)}}};function w(B,et){let _t=P(et),Dt=B&&B.c.value&&B.q.value;for(let[Jt,he]of[["uTerraC","c"],["uTerraN","n"],["uTerraQ","q"]]){let E=Dt&&B[he].value||_t[he].value;E!==_t[he].value&&_t[he].value.dispose();let L=m.u[Jt].value;L!==E&&(m.u[Jt].value=E,L&&L.dispose())}return be.vista=Dt?en[et].terra:"neutra",Dt}async function k(B){let et=Ee(B),_t=be.terra;be.c=et,be.terra=en[B].terra;let Dt=te(B);ut.dati?w(ut.dati,B):_t&&_t!==be.terra&&w(null,B);let Jt=await Dt;if(!lt){for(let E of[Jt.c,Jt.n,Jt.q])E.value&&E.value.dispose();return}if(rt!==B||be.c!==et)return;w(Jt,B)||(ut=null,setTimeout(()=>{lt&&rt===B&&k(B)},12e3)),m.u.uFitto.value=ft()?0:1,st();let he=(B+1)%5;for(let E of[`sat_${Ee(he)}.webp`,`sat_${en[he].terra}_n.webp`,`sat_${en[he].terra}_q.webp`,...en[he].cime?["alpi_q.webp"]:[]])c.scarica(E).catch(()=>{})}function st(){let B=Y;Y=$.fromScene(tt,0,.1,50),o.environment=Y.texture,B&&B.dispose()}let it=new ht,ft=()=>jt==="basso";function gt(B,et,_t=1){if(R.veloFa){let Dt=R.veloFa;R.veloFa=null,Dt()}R.veloT=0,R.veloDur=B,R.veloFa=et||null,R.veloMax=_t}function K(B){jt=B;let et=Lp[B];y.materiali.fus&&y.lucido(B!=="basso");let _t=B==="alto"?2048:1024;N.shadow.mapSize.x!==_t&&(N.shadow.mapSize.set(_t,_t),N.shadow.map&&(N.shadow.map.dispose(),N.shadow.map=null)),N.shadow.radius=B==="alto"?2.6:1.8,N.castShadow=et.ombre,a.shadowMap.enabled=et.ombre,m.livello(B),M.limite=et.particelle,I.attiva(B==="alto"),rt>=0&&_.semina(en[rt],B),A.larga=1,J()}async function j(B){B==="basso"||be.pieno||(be.pieno=!0,jt=B,await k(rt),y.vesti&&await y.vesti(!1).catch(()=>{}))}let yt=r.getExtension("KHR_parallel_shader_compile"),Ut=()=>yt?a.compileAsync(o,l):Promise.resolve(a.compile(o,l)),D=new gd({scegli:t,async cambia(B){if(B!=="basso"&&(await j(B),B==="alto"&&await I.prepara(c)),!!lt){K(B);try{await Ut()}catch(et){}i(B)}},scala(B){nt=B,J()}});function J(){let B=s.clientWidth||s.width||1280,et=s.clientHeight||s.height||720,_t=Lp[jt],Dt=Math.min(window.devicePixelRatio||1,2),Jt=Math.min(Dt,_t.righe/et,_t.righe*16/9/B*1.1)*nt,he=Math.max(64,Math.round(B*Jt)),E=Math.max(36,Math.round(et*Jt));he===xt&&E===dt||(xt=he,dt=E,a.setPixelRatio(1),a.setSize(he,E,!1),l.aspect=B/et,A.larga=Math.max(1,1.45/l.aspect),A.cambia=!0,I.misura(he,E),jt!=="basso"&&(U.misura(he,E,jt),O.misura(he,E,jt)),p.misura(he,E,jt==="alto"?.5:jt==="medio"?.3:0))}let ot=["ala","motore","coda","inseguimento"];function pt(B){if(!(Se||!lt))if(B==="ok")R.spinta=Math.min(1.4,R.spinta+1),A.ok();else if(B==="errore")A.scossa(.55),R.spinta=Math.max(-1,R.spinta-.7),R.rollV+=(Math.random()-.5)*.5;else if(B==="pezzo"){let et=y.stacca();if(A.scossa(1.1),R.rollV+=(Math.random()<.5?-1:1)*.55,et){let _t=et.mesh.position;for(let Dt=0;Dt<12;Dt++)M.nasci(hd,_t.x,_t.y,_t.z,(Math.random()-.5)*9,2+Math.random()*7,18+Math.random()*30,.1,.03,.5+Math.random()*.6,1);for(let Dt=0;Dt<5;Dt++)M.nasci(ud,_t.x,_t.y,_t.z,(Math.random()-.5)*3,Math.random()*2,25+Math.random()*20,.5,3.5,.9,.5,.35,.33,.31);!X.sequenza&&!X.emergenza&&A.taglia(et.perno.z>8?"coda":et.perno.x<-1?et.perno.z<-6?"davanti":"ala":"inseguimento",!0)}}else B==="fulmine"?(rt===3||Bt.pioggia,b.colpo(l.position,R.alt,A.m),A.scossa(.3)):B==="salto"?(x.paracadute(y.gruppo.position),X.sequenza||A.taglia("coda",!0)):B==="decollo"?(R.veloT=-1,Z.uA.value=0,G.visible=!1,R.veloFa=null,rt!==Rt&&de(Rt),mt("decollo")):B==="atterrato"?mt("atterrato"):B==="schianto"&&gt(1.1,()=>mt("schianto"))}function mt(B){if(X.sequenza=B,X.seqT=0,St=B==="schianto",M.svuota(),y.carrello(B==="decollo"||B==="atterraggio"||B==="atterrato"),y.scivoli(B==="schianto"),m.u.uSoloMare.value=St?1:0,R.rollV=0,B==="decollo"||B==="atterraggio"){S.posa(u.uScorri.value.x,u.uScorri.value.y-2600),S.gruppo.visible=!0,m.u.uPista.value.set(S.x,S.z-1100,1,0);let et=Bt.scalo;et&&(m.ancora(S.x,S.z-1100,et,et[2],et[3]),st())}B==="decollo"&&(R.distPista=-250,R.vel=42,A.taglia("decolla",!0)),B==="atterraggio"&&(R.allinea=X.allinea,R.avv=0,A.taglia("pista",!0)),B==="atterrato"&&(S.gruppo.visible||(S.posa(u.uScorri.value.x,u.uScorri.value.y-2600),S.gruppo.visible=!0,m.u.uPista.value.set(S.x,S.z-1100,1,0)),R.distPista=-300,R.vel=74,R.sbuffo=0,A.taglia("rullaggio",!0),A.scossa(.9)),B==="schianto"&&(R.vel=0,S.gruppo.visible=!1,m.u.uPista.value.z=0,A.taglia("mare",!0),A.scossa(1),R.sbuffo=0,m.nubi.visible=!1),!B&&Bt.scalo&&(m.ancora(u.uScorri.value.x,u.uScorri.value.y,Bt.parte,Bt.rotta,Bt.base),st()),B||(m.nubi.visible=!!Bt.mareNubi,S.gruppo.visible=!1,m.u.uPista.value.z=0,A.taglia("davanti",!0))}function Ct(B){if(B=ri(B|0,0,4),!(B===Rt&&rt===B)){if(Rt=B,!Lt){de(B);return}Promise.race([te(B),new Promise(et=>setTimeout(et,15e3))]).then(()=>{lt&&Rt===B&&rt!==B&&gt(1,()=>{rt!==Rt&&de(Rt),X.sequenza&&mt(null)})})}}function Qt(B){rt===0&&!X.sequenza&&m.ancora(u.uScorri.value.x,u.uScorri.value.y,B?[.76,.235]:Bt.parte,B?112:Bt.rotta,Bt.base)}function at(B){for(let Dt in B)Dt in X&&B[Dt]!==void 0&&(X[Dt]=B[Dt]);let et=X.fase==="lobby"||X.fase==="intro";X.motore=et||!B.motore,et&&(X.danno=0);let _t=X.fase==="scalo";_t!==!!R.calma&&(R.calma=_t,A.fissa=_t?"panorama":n&&n.cam||null,X.sequenza||(_t?A.taglia("panorama",!0):A.prossima())),et!==R.vetrina&&(R.vetrina=et,Qt(et),X.sequenza||A.taglia(et?"vetrina":"davanti",!0)),X.fase==="atterraggio"&&X.sequenza!=="atterraggio"&&X.sequenza!=="atterrato"&&X.sequenza!=="schianto"&&!R.inArrivo&&(R.inArrivo=!0,Lt&&!(n&&n.fermo)?gt(1,()=>mt("atterraggio")):mt("atterraggio")),X.fase!=="atterraggio"&&X.fase!=="fine"&&(R.inArrivo=!1),(X.fase==="volo"||X.fase==="lobby"||X.fase==="scalo")&&(X.sequenza==="atterrato"||X.sequenza==="schianto"||X.sequenza==="atterraggio")&&(y.ripara(),gt(1,()=>mt(null))),et&&y.quantiPersi()&&y.ripara()}function ue(B){X.t+=B,X.seqT+=B,u.uTempo.value=X.t;let et=(Tt,se,Ie)=>Tt+(se-Tt)*(1-Math.exp(-B*Ie));R.q=et(R.q,X.quota,.8),R.danno=et(R.danno,X.danno,1.2),R.spinta*=Math.exp(-B*.9);let _t=mb[rt],Dt=X.sequenza,Jt=u.uScorri.value,he=X.emergenza;he!==R.emPrima&&(R.emPrima=he,R.emT=0,Gt(he)),R.emT+=B;let E,L=0,H=X.rollio*.5,V=0,q=null,vt=he==="turbolenza"?1:0;if(X.scossa=et(X.scossa,vt*.9+R.danno*R.danno*.2+(X.motore?0:.1)+(rt===3&&!Dt?.05:0),3),Dt==="decollo"){R.vel=Math.min(92,R.vel+B*15);let Tt=Math.max(0,X.seqT-2.3);R.distPista-=R.vel*B,R.alt=4.02+Tt*Tt*6.5,V=Tt>0||X.seqT>1.9?.2:0,q=-R.alt,X.seqT>4&&y.carrello(!1),X.seqT>6.4&&R.veloT<0&&gt(1,()=>mt(null)),E=R.vel*B}else if(Dt==="atterraggio"){R.avv=et(R.avv,X.avvicina,6),R.allinea=et(R.allinea,X.allinea,3.5);let Tt=R.avv,se=2500*(1-Tt)-300*Tt,Ie=R.distPista;R.distPista=se,E=Math.max(0,Ie-se);let Te=1-Tt;R.alt=4.02+168*Math.pow(Te,1.12),V=-.035+.11*ri((Tt-.82)/.18,0,1),q=-R.alt,X.scossa=Math.max(X.scossa,.12),H+=Math.sin(X.t*1.3)*.05*Te}else if(Dt==="atterrato")R.vel=Math.max(0,R.vel-B*(R.vel>12?8.5:3)),R.distPista-=R.vel*B,E=R.vel*B,R.alt=4.02,q=-4.02,H=0,V=.055*ri(1-(X.seqT-.8)/1.5,0,1),X.scossa=Math.max(X.scossa,R.vel*.006),R.allinea=et(R.allinea,0,.6);else if(Dt==="schianto")E=0,R.alt=.95,q=-.95,H=Math.sin(X.t*.8)*.022+.03,V=-.02+Math.sin(X.t*.63)*.014,X.scossa=0;else{R.vel=et(R.vel,R.vetrina?45:190,1),E=R.vel*B;let Tt=_t[0]+(_t[1]-_t[0])*ri(R.q,0,1),se=R.alt;R.alt=R.altPrima===void 0?Tt:et(R.alt,Tt,1),R.altPrima=1,R.salita=et(R.salita,ri((R.alt-se)/Math.max(B,.001)/90,-1,1),1.5),V=.035+R.salita*.1+R.spinta*.035-R.danno*.03,H+=Math.sin(X.t*.37)*.035+Math.sin(X.t*.9)*.05*R.danno+(X.motore?0:-.1),L=Math.sin(R.roll)*26*B,he==="ostacolo"&&(L+=Math.sin(R.roll)*20*B)}vt&&(R.rollV+=(Math.random()-.5)*14*B,H+=Math.sin(X.t*3.1)*.09),R.rollV+=((H-R.roll)*5.2-R.rollV*3)*B,R.roll+=R.rollV*B,R.pitch=et(R.pitch,V,1.6),Jt.x+=L,Jt.y-=E,Dt&&Dt!=="schianto"&&(Jt.y=S.z+R.distPista,Jt.x=S.x+(Dt==="atterraggio"||Dt==="atterrato"?R.allinea*46:0));let Nt=y.gruppo,Mt=Dt?0:1,wt=X.scossa;Nt.position.set(Math.sin(X.t*.43)*.5*Mt+Math.sin(X.t*23)*.03*wt,(Math.sin(X.t*.61)*.55+R.spinta*1.1-R.danno*.5)*Mt+Math.sin(X.t*27)*.06*wt+(vt?Math.sin(X.t*4.3)*.9+Math.sin(X.t*7.1)*.4:0),0),Dt==="schianto"&&(Nt.position.y=Math.sin(X.t*.9)*.16),ne.set(R.pitch+Math.sin(X.t*21)*.0016*wt,0,-R.roll+Math.sin(X.t*25)*.0035*wt),Nt.quaternion.setFromEuler(ne),(Dt==="atterraggio"||Dt==="atterrato")&&(ne.set(R.pitch,-(X.allinea-R.allinea)*.25,-R.roll,"YXZ"),Nt.quaternion.setFromEuler(ne)),Nt.updateMatrixWorld(),X.suolo=q,X.rpm=Dt==="schianto"?0:1;let Zt=Dt==="schianto"||Dt==="atterrato"||Dt==="decollo"&&X.seqT<3;y.u.uFless.value=(Zt?-.15:.75)+Math.sin(X.t*2.1)*(.05+.28*R.danno+vt*.35)+Math.sin(X.t*17)*.05*wt+R.spinta*.15,y.u.uFlessAs.value=Math.sin(X.t*2.9)*(.05*R.danno+vt*.22)-R.rollV*.25,y.u.uTremo.value=Zt?0:Math.sin(X.t*22)*(.006+.05*wt+(vt?.055:0)+R.danno*.03)*(.6+.4*Math.sin(X.t*1.7)),y.u.uFlap.value=et(y.u.uFlap.value,Dt==="atterraggio"||Dt==="atterrato"?.52:Dt==="decollo"?.2:0,2),y.u.uFuliggine.value=ri(R.danno*1.1-.15+(X.motore?0:.5),0,1),y.aggiorna(B,X),me(B),fc(B),dc();let ee=R.alt-(Bt.mareNubi||0);m.aggiorna(R.alt,ee),S.aggiorna(B,Jt,R.alt,l,dt),x.aggiorna(B,X,R,M),A.aggiorna(B,X,Nt),xd(B),A.stacco&&(A.stacco=!1,I.taglio()),l.updateMatrixWorld(),_.base=_t[2],_.mesh.visible=Dt!=="schianto"||!0,_.aggiorna(E,L,R.alt,l.position),M.aggiorna(B,q===null?-1e9:q),I.aggiorna(B,l,R.alt,Jt,_t[2]),rt===3&&!Dt&&(R.lampT-=B,R.lampT<0&&(R.lampT=3.5+Math.random()*6,b.colpo(l.position,R.alt,A.m))),b.aggiorna(B,u.uLampo.value),b.pioggia.visible&&(b.uP.uForza.value=1,b.uP.uVel.value.set(0,-14,Dt?20:85)),N.position.copy(u.uSole.value).multiplyScalar(70);let ve=u.uLampo.value;if(N.color.copy(u.uColSole.value),N.color.r+=ve.r*1.2,N.color.g+=ve.g*1.2,N.color.b+=ve.b*1.2,R.veloT>=0){let Tt=R.vero||B;R.vero=0,R.veloT+=Math.min(Tt,.28),Z.uTv.value+=Tt;let se=R.veloT/R.veloDur,Ie=Math.sin(Math.min(1,se)*Math.PI);if(Z.uA.value=Math.min(1,Ie*1.3)*R.veloMax,se>.42&&R.veloFa){let Te=R.veloFa;R.veloFa=null,Te()}se>=1&&(R.veloT=-1,Z.uA.value=0),G.visible=Z.uA.value>.003}else if(!Dt&&!he&&(R.passaT-=B,R.passaT<0)){R.passaT=16+Math.random()*16;let Tt=R.alt-_t[2];Tt>-500&&Tt<900&&gt(1.3,null,.72)}}function Gt(B){if(!B){X.sequenza||(x.via(),A.prossima());return}X.sequenza||(B==="turbolenza"?A.taglia("inseguimento",!0):B==="motore"?A.taglia("avaria",!0):B==="ostacolo"?(x.arriva(),A.taglia("avanti",!0)):B==="ispettore"?A.taglia("fianco",!0):A.taglia("passaggio",!0))}let Et=B=>Xt.copy(B).applyMatrix4(y.gruppo.matrixWorld);function me(B){let et=X.sequenza,_t=jt==="basso",Dt=et==="schianto"?1.5:et==="atterrato"?Math.max(4,R.vel):74,Jt=ri((R.danno-.18)*1.5,0,1)+(X.motore?0:.5),he=_t?22:62;if(Jt>.02)for(R.fumoR+=B*he*(et==="schianto"?.25:.45+.55*ri(Jt,0,1));R.fumoR>1;){R.fumoR--;let L=Et(y.motoreSx),H=ri(.45+Jt,0,1.3),V=.2-.165*ri(Jt,0,1),q=et==="schianto"?2.6:.4;M.nasci(ud,L.x+(Math.random()-.5)*.5,L.y+(Math.random()-.5)*.5,L.z+Math.random()*Dt/he,(Math.random()-.5)*2.2,q+(Math.random()-.5)*1.6,Dt*(.9+Math.random()*.2),.7*H,(_t?8:7)*H,_t?2:2.4,ri(.3+Jt*.45,0,.8),V,V*.96,V*.92)}let E=et==="schianto"?0:ri((R.danno-.55)*2.2,0,1)+(X.motore?0:.85);if(E>.05)for(R.fuocoR+=B*(_t?16:30);R.fuocoR>1;){R.fuocoR--;let L=Et(y.motoreSx),H=ri(.55+E*.6,0,1.2)*(.75+Math.random()*.5);M.nasci(ev,L.x+(Math.random()-.5)*.9,L.y+(Math.random()-.5)*1,L.z-2.6+Math.random()*3.2,(Math.random()-.5)*1.5,Math.random()*1.2,7+Math.random()*9,.75*H,1.15*H,.22+Math.random()*.2,.34/Bt.esposizione),Math.random()<.22&&M.nasci(hd,L.x,L.y,L.z,(Math.random()-.5)*6,Math.random()*4,30+Math.random()*20,.06,.02,.5+Math.random()*.5,.35/Bt.esposizione)}if(et==="atterrato"&&X.seqT<1.3)for(R.sbuffo+=B*(_t?24:50);R.sbuffo>1;){R.sbuffo--;let L=Math.random()<.5?-3.8:3.8;M.nasci(ud,L+(Math.random()-.5),-3.7,1.5,(Math.random()-.5)*3,1+Math.random()*2,R.vel*.72,.6,5.5,1.6,.55,.75,.75,.77)}if(et==="schianto"&&X.seqT<1.6)for(R.sbuffo+=B*(_t?30:70);R.sbuffo>1;){R.sbuffo--;let L=Math.random()<.5?-1:1;M.nasci(hc,L*(2+Math.random()*6),-.6,-15+Math.random()*28,L*(4+Math.random()*8),7+Math.random()*9,(Math.random()-.5)*8,.8,5,1.7,.55,.9,.93,.95)}}let Oe=[new C(-17.1,.9,5.2),new C(17.1,.9,5.2),new C(0,2.18,-3.5),new C(0,-2.5,-1),new C(0,1.4,20.6),new C(-2.3,-1.25,-5.2),new C(2.3,-1.25,-5.2)],Qe=[-2.3,2.3].map(B=>{let et=new qi(.25,6.5,46,28,1,!0);et.translate(0,-23,0),et.rotateX(Math.PI/2*-1+Math.PI-.06);let _t=new Yt(et,null);return _t.position.set(B,-1.25,-5.3),_t.frustumCulled=!1,_t.renderOrder=11,_t.visible=!1,y.gruppo.add(_t),_t});Qe[0].material=Qe[1].material=new ae({uniforms:{uF:{value:1},uTempo:u.uTempo,uRumori:d.rumori},transparent:!0,depthWrite:!1,side:Ve,blending:Pi,blendSrc:ii,blendDst:ii,vertexShader:"varying vec3 vN, vV, vL; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); vV = p.xyz; vN = normalMatrix * normal; vL = position; gl_Position = projectionMatrix * p; }",fragmentShader:`uniform float uF, uTempo; uniform sampler2D uRumori; varying vec3 vN, vV, vL; void main(){ float q = length(vL) / 46.0, b = pow(abs(dot(normalize(vN), normalize(vV))), 2.2), n = texture2D(uRumori, vec2(vL.x * 0.05 + vL.y * 0.04, vL.z * 0.02 + uTempo * 0.9)).b;
      gl_FragColor = vec4(vec3(1.0, 0.95, 0.84) * uF * b * (0.35 + 1.1 * n) * (1.0 - q) * (1.0 - q) / (1.0 + q * 9.0), 0.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function dc(){let B=!!(jt!=="basso"&&(Bt.notte||X.sequenza&&Bt.mareNubi)&&X.sequenza!=="schianto");Qe[0].visible=Qe[1].visible=B,Qe[0].material.uniforms.uF.value=(Bt.notte?.55:.5)/Bt.esposizione;let et=Bt.notte?.42:.9/Bt.esposizione*.35,_t=y.u.uFless.value,Dt=X.t,Jt=vd(Dt*.9)<.05||vd(Dt*.9)>.12&&vd(Dt*.9)<.16?1:0,he=vd(Dt*.8+.4)<.09?1:0,E=Bt.notte?1:.55;for(let L=0;L<7;L++){re.copy(Oe[L]),L<2&&(re.y+=_t,y.vero||re.set(Math.sign(re.x)*16.8,.3,3.5));let H=Et(re);L===0?M.luce(0,H.x,H.y,H.z,1.1*E,2.2*et+Jt*9*et,1,.1+Jt*.8,.07+Jt*.8):L===1?M.luce(1,H.x,H.y,H.z,1.1*E,2.2*et+Jt*9*et,.1+Jt*.9,1,.35+Jt*.6):L<4?M.luce(L,H.x,H.y,H.z,1.1*E,he*4*et,1,.09,.04):L===4?M.luce(4,H.x,H.y,H.z,1.1*E,1.8*et,1,1,1):M.luce(L,H.x,H.y,H.z,1*E,X.sequenza==="atterraggio"||X.sequenza==="decollo"||X.sequenza==="atterrato"||Bt.notte?5*et:0,1,.95,.85)}}let Mn=new C;function xd(B){l.getWorldDirection(Mn);let et=Bt.notte?0:ri((Mn.dot(u.uSole.value)-.86)/.12,0,1);R.occhio=A.stacco?et*.5:(R.occhio||0)+(et-(R.occhio||0))*(1-Math.exp(-B*.9)),a.toneMappingExposure=Bt.esposizione*(1.06-.24*R.occhio)}function fc(B){if(X.sequenza&&X.sequenza!=="decollo"&&X.sequenza!=="atterraggio")return;let et=jt==="basso",_t=74,Dt=ri(Math.abs(R.rollV)*2.4+Math.abs(R.roll)*1.6+R.spinta*.5-.12,0,1)*(Bt.notte?.5:1);if(!et&&Dt>.05)for(R.scieR=(R.scieR||0)+B*46;R.scieR>1;){R.scieR--;for(let Jt=0;Jt<2;Jt++){re.copy(Oe[Jt]),re.y+=y.u.uFless.value,re.z+=1;let he=Et(re);M.nasci(hc,he.x,he.y,he.z+Math.random()*1.6,0,-.5,_t,.1,.55,.55,.3*Dt,1,1,1)}}if(T.mesh.visible=!!(!et&&Bt.condensa&&X.motore&&!X.sequenza),R.brandT=(R.brandT===void 0?3:R.brandT)-B,R.brandT<0&&!X.sequenza&&Bt.notte){R.brandT=2.2+Math.random()*5,l.getWorldDirection(Mn);let Jt=et?1:3;for(let he=0;he<Jt;he++)M.nasci(hc,l.position.x+Mn.x*16+(Math.random()-.5)*16,l.position.y+Mn.y*16-3+(Math.random()-.5)*7,l.position.z+Mn.z*16-50-he*9,0,0,88,5,7,1.25,.13,1,1,1)}}let pc={raggi:0,calore:0,gocce:0,tinta:new ht,motori:[new C,new C],getto:new C};function sn(B=.033){a.info.reset();let et=X.sequenza?ri(1.6-R.alt/60,0,1):0;f.uSagomaK.value=et,f.uSagomaR.value=.9+Math.max(0,R.alt-4)*.16,et>.01&&y.vero&&(v.position.copy(u.uSole.value).multiplyScalar(120),v.up.set(0,1,.01),v.lookAt(0,0,0),v.updateMatrixWorld(),f.uSagomaM.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.sagoma(a,h,v)),l.updateMatrixWorld();let _t=X.sequenza?ri(1.5-R.alt/50,0,1):0;if(_t>.01&&p.rt&&(N.layers.enable(1),W.layers.enable(1),p.includi(y.gruppo),p.includi(M.mesh),p.includi(S.luci)),p.disegna(a,o,l,-R.alt,_t),I.disegna(l),U.pronta&&jt!=="basso"&&!(n&&n.senzaLente)){U.disegna(o,l,u.uScorri.value.x,R.alt,u.uScorri.value.y,B);let Dt=X.motore&&X.rpm>0,Jt=pc;Jt.raggi=Bt.notte?0:.85*(1-Z.uA.value),Jt.calore=Dt&&!Bt.notte?X.sequenza?1:.7:0,Jt.gocce=Bt.pioggia?1:0,Jt.motori[0].copy(y.motoreSx).applyMatrix4(y.gruppo.matrixWorld),Jt.motori[1].copy(y.motoreDx).applyMatrix4(y.gruppo.matrixWorld),Jt.getto.set(0,0,1).transformDirection(y.gruppo.matrixWorld);let he=Math.max(u.uColSole.value.r,.001);Jt.tinta.copy(u.uColSole.value).multiplyScalar(.62/he),O.disegna(U.A,l,u,Jt)}else a.render(o,l)}let _r=!1;function yr(B){if(qt=lt&&Wt&&!Se?requestAnimationFrame(yr):0,!qt||!Lt||D.meta&&(_r=!_r))return;let et=ce?B-ce:16;ce=B,D.misura(et),R.vero=et/1e3,ue(ri(et/1e3,.001,.07)),sn(ri(et/1e3,.001,.07))}let Ha=B=>{B.preventDefault(),Se=!0,cancelAnimationFrame(qt),qt=0,i("perso")};s.addEventListener("webglcontextlost",Ha);let Rs=()=>{ce=0,D.riparti()};document.addEventListener("visibilitychange",Rs),K(t==="auto"?"basso":t);let Cs=n&&n.tratta!==void 0?n.tratta:0;Rt=Cs,de(Cs),y.facce(["\u{1F920}","\u{1F60E}","\u{1F913}","\u{1F978}","\u{1F631}","\u{1F921}"].map(B=>({e:B,stato:"a"})));let Va=ft(),ns=[k(Cs),c.in(d.rumori,"rumori.webp",{ridotta:!1}),c.in(d.onde,"onde.webp",{aniso:2}),c.in(d.nubi,"nubi.webp",{ridotta:Va,ripeti:!1}),y.carica(c,Va).catch(B=>console.warn("scena: modello non caricato,",B.message)),y.svale(e+"../svale.webp").catch(()=>{})];if(t==="alto"&&ns.push(I.prepara(c)),await Promise.race([Promise.all(ns),new Promise(B=>setTimeout(B,9e3))]),lt&&rt!==Cs&&await Promise.race([k(rt),new Promise(B=>setTimeout(B,12e3))]),!lt)return null;if(a.getContext().isContextLost())throw new Error("contesto WebGL perso");t!=="auto"&&t!=="basso"&&(be.pieno=!0),J();try{await Promise.race([Ut(),new Promise(B=>setTimeout(B,6e3))])}catch(B){}Lt=!0,R.vetrina=!0,Qt(!0),A.taglia("vetrina",!0),ue(.016),sn(),i(jt),n&&n.fermo||(qt=requestAnimationFrame(yr));let mc={tratta:Ct,stato:at,evento:pt,ridimensiona:J,facce:B=>y.facce(B||[]),qualita(B){D.scegli(B)},attiva(B){Wt!==!!B&&(Wt=!!B,ce=0,D.riparti(),Wt&&!qt&&lt&&!Se&&(qt=requestAnimationFrame(yr)))},statistiche:()=>({tratta:rt,mappa:be.vista||"",fps:Math.round(D.fps*10)/10,livello:jt,scala:Math.round(nt*(D.meta,1)*100)/100,meta:D.meta,pixel:xt+"x"+dt,chiamate:a.info.render.calls,triangoli:a.info.render.triangles,texture:a.info.memory.textures}),distruggi(){if(lt){lt=!1,cancelAnimationFrame(qt),s.removeEventListener("webglcontextlost",Ha),document.removeEventListener("visibilitychange",Rs),c.vivo=!1;for(let B of[m,_,y,M,b,S,x,I,T])B.distruggi();g.geometry.dispose(),g.material.dispose(),h.dispose(),p.distruggi(),G.material.dispose(),bt.geometry.dispose(),ct.dispose(),N.dispose(),Y&&Y.dispose(),$.dispose(),Vt&&Vt.lut.dispose(),U.elimina(),O.distruggi();for(let B of Qe)B.geometry.dispose();Qe[0].material.dispose();for(let B in d)d[B].value.dispose();a.dispose()}}};return n&&(mc.debug={S:X,L:R,regia:A,aereo:y,passo:ue,disegna:sn,R:a,scena:o,cam:l,inizia:mt,applicaTratta:de,governo:D,U:u,terra:m,nuvole:_,volume:I,configura:K}),mc}return hv(vb);})();
