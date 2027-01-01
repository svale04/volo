var VoloScena=(()=>{var yc=Object.defineProperty,fv=Object.defineProperties,dv=Object.getOwnPropertyDescriptor,pv=Object.getOwnPropertyDescriptors,mv=Object.getOwnPropertyNames,Fp=Object.getOwnPropertySymbols;var Bp=Object.prototype.hasOwnProperty,gv=Object.prototype.propertyIsEnumerable;var Op=(s,e,t)=>e in s?yc(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,Je=(s,e)=>{for(var t in e||(e={}))Bp.call(e,t)&&Op(s,t,e[t]);if(Fp)for(var t of Fp(e))gv.call(e,t)&&Op(s,t,e[t]);return s},Mt=(s,e)=>fv(s,pv(e));var zp=(s,e)=>{for(var t in e)yc(s,t,{get:e[t],enumerable:!0})},vv=(s,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of mv(e))!Bp.call(s,n)&&n!==t&&yc(s,n,{get:()=>e[n],enumerable:!(i=dv(e,n))||i.enumerable});return s};var xv=s=>vv(yc({},"__esModule",{value:!0}),s);var wb={};zp(wb,{creaScena:()=>Tb});var Mi={};zp(Mi,{ACESFilmicToneMapping:()=>Rh,AddEquation:()=>Dn,AddOperation:()=>zd,AdditiveAnimationBlendMode:()=>Oh,AdditiveBlending:()=>ba,AgXToneMapping:()=>Ch,AlphaFormat:()=>Fh,AlwaysCompare:()=>Vh,AlwaysDepth:()=>uo,AlwaysStencilFunc:()=>Jd,AmbientLight:()=>ol,AnimationAction:()=>vl,AnimationClip:()=>Es,AnimationLoader:()=>Nu,AnimationMixer:()=>Yu,AnimationObjectGroup:()=>Xu,AnimationUtils:()=>Du,ArcCurve:()=>Lo,ArrayCamera:()=>dl,ArrowHelper:()=>mh,AttachedBindMode:()=>mu,Audio:()=>ml,AudioAnalyser:()=>qu,AudioContext:()=>Sa,AudioListener:()=>ku,AudioLoader:()=>Vu,AxesHelper:()=>gh,BackSide:()=>di,BasicDepthPacking:()=>Yd,BasicShadowMap:()=>l0,BatchedMesh:()=>wo,BezierInterpolant:()=>nl,Bone:()=>ta,BooleanKeyframeTrack:()=>In,Box2:()=>xl,Box3:()=>si,Box3Helper:()=>dh,BoxGeometry:()=>Li,BoxHelper:()=>fh,BufferAttribute:()=>Fe,BufferGeometry:()=>Ue,BufferGeometryLoader:()=>fl,ByteType:()=>Lh,Cache:()=>fn,Camera:()=>Ni,CameraHelper:()=>hh,CanvasTexture:()=>xs,CapsuleGeometry:()=>Yi,CatmullRomCurve3:()=>Do,CineonToneMapping:()=>Ah,CircleGeometry:()=>Co,ClampToEdgeWrapping:()=>mi,Clock:()=>ju,Color:()=>he,ColorKeyframeTrack:()=>va,ColorManagement:()=>_t,Compatibility:()=>q0,CompressedArrayTexture:()=>Cu,CompressedCubeTexture:()=>Pu,CompressedTexture:()=>er,CompressedTextureLoader:()=>Uu,ConeGeometry:()=>_s,ConstantAlphaFactor:()=>Fd,ConstantColorFactor:()=>Nd,Controls:()=>xh,CubeCamera:()=>hr,CubeDepthTexture:()=>ra,CubeReflectionMapping:()=>en,CubeRefractionMapping:()=>Nn,CubeTexture:()=>vs,CubeTextureLoader:()=>Fu,CubicBezierCurve:()=>oa,CubicBezierCurve3:()=>No,CubicInterpolant:()=>tl,CullFaceBack:()=>Mh,CullFaceFront:()=>Md,CullFaceFrontBack:()=>o0,CullFaceNone:()=>yd,Curve:()=>Vi,CurvePath:()=>Fo,CustomBlending:()=>_i,CustomToneMapping:()=>Ta,CylinderGeometry:()=>oi,Cylindrical:()=>th,Data3DTexture:()=>Zn,DataArrayTexture:()=>Zs,DataTexture:()=>Qt,DataTextureLoader:()=>Ou,DataUtils:()=>ws,DecrementStencilOp:()=>b0,DecrementWrapStencilOp:()=>T0,DefaultLoadingManager:()=>cp,DepthFormat:()=>dn,DepthStencilFormat:()=>xn,DepthTexture:()=>Qi,DetachedBindMode:()=>Hd,DirectionalLight:()=>ur,DirectionalLightHelper:()=>uh,DiscreteInterpolant:()=>il,DodecahedronGeometry:()=>Po,DoubleSide:()=>Nt,DstAlphaFactor:()=>Cd,DstColorFactor:()=>Id,DynamicCopyUsage:()=>z0,DynamicDrawUsage:()=>On,DynamicReadUsage:()=>F0,EdgesGeometry:()=>Io,EllipseCurve:()=>tr,EqualCompare:()=>Qd,EqualDepth:()=>fo,EqualStencilFunc:()=>C0,EquirectangularReflectionMapping:()=>pr,EquirectangularRefractionMapping:()=>mr,Euler:()=>Hi,EventDispatcher:()=>zi,ExternalTexture:()=>aa,ExtrudeGeometry:()=>Ho,FileLoader:()=>ji,Float16BufferAttribute:()=>Tu,Float32BufferAttribute:()=>Pe,FloatType:()=>ri,Fog:()=>yo,FogExp2:()=>_o,FramebufferTexture:()=>sa,FrontSide:()=>es,Frustum:()=>Cn,FrustumArray:()=>ia,GLBufferAttribute:()=>Ku,GLSL1:()=>V0,GLSL3:()=>Gh,GreaterCompare:()=>jd,GreaterDepth:()=>mo,GreaterEqualCompare:()=>Hh,GreaterEqualDepth:()=>po,GreaterEqualStencilFunc:()=>D0,GreaterStencilFunc:()=>I0,GridHelper:()=>lh,Group:()=>ni,HTMLTexture:()=>Iu,HalfFloatType:()=>qt,HemisphereLight:()=>lr,HemisphereLightHelper:()=>oh,IcosahedronGeometry:()=>nr,ImageBitmapLoader:()=>Hu,ImageLoader:()=>Ts,ImageUtils:()=>xo,IncrementStencilOp:()=>S0,IncrementWrapStencilOp:()=>E0,InstancedBufferAttribute:()=>ai,InstancedBufferGeometry:()=>gn,InstancedInterleavedBuffer:()=>hl,InstancedMesh:()=>To,Int16BufferAttribute:()=>bu,Int32BufferAttribute:()=>Eu,Int8BufferAttribute:()=>yu,IntType:()=>Sl,InterleavedBuffer:()=>gs,InterleavedBufferAttribute:()=>Jn,Interpolant:()=>Qn,InterpolateBezier:()=>gu,InterpolateDiscrete:()=>Zr,InterpolateLinear:()=>vo,InterpolateSmooth:()=>so,InterpolationSamplingMode:()=>W0,InterpolationSamplingType:()=>k0,InvertStencilOp:()=>w0,KeepStencilOp:()=>ro,KeyframeTrack:()=>Di,LOD:()=>So,LatheGeometry:()=>Vo,Layers:()=>Js,LessCompare:()=>Kd,LessDepth:()=>ho,LessEqualCompare:()=>zh,LessEqualDepth:()=>Xs,LessEqualStencilFunc:()=>P0,LessStencilFunc:()=>R0,Light:()=>mn,LightProbe:()=>cl,LightShadow:()=>cr,Line:()=>pn,Line3:()=>nh,LineBasicMaterial:()=>fi,LineCurve:()=>la,LineCurve3:()=>Uo,LineDashedMaterial:()=>el,LineLoop:()=>Ao,LineSegments:()=>Ii,LinearFilter:()=>ot,LinearInterpolant:()=>ga,LinearMipMapLinearFilter:()=>d0,LinearMipMapNearestFilter:()=>f0,LinearMipmapLinearFilter:()=>Ai,LinearMipmapNearestFilter:()=>Ih,LinearSRGBColorSpace:()=>Xi,LinearToneMapping:()=>Th,LinearTransfer:()=>$r,Loader:()=>xi,LoaderUtils:()=>Ma,LoadingManager:()=>_a,LoopOnce:()=>Vd,LoopPingPong:()=>kd,LoopRepeat:()=>Gd,MOUSE:()=>r0,Material:()=>jt,MaterialBlending:()=>c0,MaterialLoader:()=>ul,MathUtils:()=>rp,Matrix2:()=>ih,Matrix3:()=>lt,Matrix4:()=>Ve,MaxEquation:()=>wd,Mesh:()=>Be,MeshBasicMaterial:()=>Ki,MeshDepthMaterial:()=>bs,MeshDistanceMaterial:()=>ma,MeshLambertMaterial:()=>Qo,MeshMatcapMaterial:()=>jo,MeshNormalMaterial:()=>Ko,MeshPhongMaterial:()=>Jo,MeshPhysicalMaterial:()=>rr,MeshStandardMaterial:()=>Ss,MeshToonMaterial:()=>$o,MinEquation:()=>Td,MirroredRepeatWrapping:()=>Yn,MixOperation:()=>Bd,MultiplyBlending:()=>bh,MultiplyOperation:()=>Ea,NearestFilter:()=>Dt,NearestMipMapLinearFilter:()=>h0,NearestMipMapNearestFilter:()=>u0,NearestMipmapLinearFilter:()=>Ml,NearestMipmapNearestFilter:()=>wa,NeutralToneMapping:()=>Ph,NeverCompare:()=>$d,NeverDepth:()=>co,NeverStencilFunc:()=>A0,NoBlending:()=>Rs,NoColorSpace:()=>Fn,NoNormalPacking:()=>v0,NoToneMapping:()=>vn,NormalAnimationBlendMode:()=>nc,NormalBlending:()=>dr,NormalGAPacking:()=>_0,NormalRGPacking:()=>x0,NotEqualCompare:()=>ep,NotEqualDepth:()=>go,NotEqualStencilFunc:()=>L0,NumberKeyframeTrack:()=>ar,Object3D:()=>It,ObjectLoader:()=>zu,ObjectSpaceNormalMap:()=>Zd,OctahedronGeometry:()=>da,OneFactor:()=>Wt,OneMinusConstantAlphaFactor:()=>Od,OneMinusConstantColorFactor:()=>Ud,OneMinusDstAlphaFactor:()=>Pd,OneMinusDstColorFactor:()=>Ld,OneMinusSrcAlphaFactor:()=>ts,OneMinusSrcColorFactor:()=>_l,OrthographicCamera:()=>jn,PCFShadowMap:()=>As,PCFSoftShadowMap:()=>Sd,PMREMGenerator:()=>_r,Path:()=>ys,PerspectiveCamera:()=>Ht,Plane:()=>Oi,PlaneGeometry:()=>Zi,PlaneHelper:()=>ph,PointLight:()=>al,PointLightHelper:()=>ah,Points:()=>js,PointsMaterial:()=>na,PolarGridHelper:()=>ch,PolyhedronGeometry:()=>Kn,PositionalAudio:()=>Wu,PropertyBinding:()=>Ct,PropertyMixer:()=>gl,QuadraticBezierCurve:()=>ca,QuadraticBezierCurve3:()=>ua,Quaternion:()=>Gt,QuaternionKeyframeTrack:()=>or,QuaternionLinearInterpolant:()=>sl,R11_EAC_Format:()=>Nl,RED_GREEN_RGTC2_Format:()=>Na,RED_RGTC1_Format:()=>ec,REVISION:()=>_d,RG11_EAC_Format:()=>Da,RGBADepthPacking:()=>Bh,RGBAFormat:()=>vi,RGBAIntegerFormat:()=>wl,RGBA_ASTC_10x10_Format:()=>Zl,RGBA_ASTC_10x5_Format:()=>ql,RGBA_ASTC_10x6_Format:()=>Xl,RGBA_ASTC_10x8_Format:()=>Yl,RGBA_ASTC_12x10_Format:()=>Jl,RGBA_ASTC_12x12_Format:()=>$l,RGBA_ASTC_4x4_Format:()=>Ol,RGBA_ASTC_5x4_Format:()=>Bl,RGBA_ASTC_5x5_Format:()=>zl,RGBA_ASTC_6x5_Format:()=>Hl,RGBA_ASTC_6x6_Format:()=>Vl,RGBA_ASTC_8x5_Format:()=>Gl,RGBA_ASTC_8x6_Format:()=>kl,RGBA_ASTC_8x8_Format:()=>Wl,RGBA_BPTC_Format:()=>Kl,RGBA_ETC2_EAC_Format:()=>Dl,RGBA_PVRTC_2BPPV1_Format:()=>Pl,RGBA_PVRTC_4BPPV1_Format:()=>Cl,RGBA_S3TC_DXT1_Format:()=>Pa,RGBA_S3TC_DXT3_Format:()=>Ia,RGBA_S3TC_DXT5_Format:()=>La,RGBDepthPacking:()=>m0,RGBFormat:()=>Aa,RGBIntegerFormat:()=>p0,RGB_BPTC_SIGNED_Format:()=>Ql,RGB_BPTC_UNSIGNED_Format:()=>jl,RGB_ETC1_Format:()=>Il,RGB_ETC2_Format:()=>Ll,RGB_PVRTC_2BPPV1_Format:()=>Rl,RGB_PVRTC_4BPPV1_Format:()=>Al,RGB_S3TC_DXT1_Format:()=>Ca,RGDepthPacking:()=>g0,RGFormat:()=>_n,RGIntegerFormat:()=>Tl,RawShaderMaterial:()=>pa,Ray:()=>$n,Raycaster:()=>Qu,RectAreaLight:()=>ll,RedFormat:()=>vr,RedIntegerFormat:()=>Ra,ReinhardToneMapping:()=>wh,RenderObjectRefreshType:()=>X0,RenderTarget:()=>jr,RenderTarget3D:()=>Zu,RepeatWrapping:()=>Rn,ReplaceStencilOp:()=>M0,ReverseSubtractEquation:()=>Ed,RingGeometry:()=>sr,SIGNED_R11_EAC_Format:()=>Ul,SIGNED_RED_GREEN_RGTC2_Format:()=>ic,SIGNED_RED_RGTC1_Format:()=>tc,SIGNED_RG11_EAC_Format:()=>Fl,SRGBColorSpace:()=>$t,SRGBTransfer:()=>Rt,Scene:()=>hi,ShaderChunk:()=>pt,ShaderLib:()=>yn,ShaderMaterial:()=>je,ShadowMaterial:()=>Zo,Shape:()=>Ms,ShapeGeometry:()=>Go,ShapePath:()=>vh,ShapeUtils:()=>$i,ShortType:()=>Dh,Skeleton:()=>Eo,SkeletonHelper:()=>rh,SkinnedMesh:()=>bo,Source:()=>vu,Sphere:()=>Kt,SphereGeometry:()=>Pn,Spherical:()=>eh,SphericalHarmonics3:()=>ya,SplineCurve:()=>ha,SpotLight:()=>rl,SpotLightHelper:()=>sh,Sprite:()=>Mo,SpriteMaterial:()=>ea,SrcAlphaFactor:()=>Eh,SrcAlphaSaturateFactor:()=>Dd,SrcColorFactor:()=>Rd,StaticCopyUsage:()=>B0,StaticDrawUsage:()=>sc,StaticReadUsage:()=>U0,StereoCamera:()=>Gu,StreamCopyUsage:()=>H0,StreamDrawUsage:()=>N0,StreamReadUsage:()=>O0,StringKeyframeTrack:()=>Ln,SubtractEquation:()=>bd,SubtractiveBlending:()=>Sh,TOUCH:()=>a0,TangentSpaceNormalMap:()=>Un,TetrahedronGeometry:()=>ko,Texture:()=>Ot,TextureLoader:()=>Bu,TextureSource:()=>qi,TextureUtils:()=>_h,Timer:()=>pl,TimestampQuery:()=>G0,TorusGeometry:()=>Wo,TorusKnotGeometry:()=>qo,Triangle:()=>ms,TriangleFanDrawMode:()=>Xd,TriangleStripDrawMode:()=>qd,TrianglesDrawMode:()=>Wd,TubeGeometry:()=>Xo,UVMapping:()=>yl,Uint16BufferAttribute:()=>Ks,Uint32BufferAttribute:()=>Qs,Uint8BufferAttribute:()=>Mu,Uint8ClampedBufferAttribute:()=>Su,Uniform:()=>Ju,UniformsGroup:()=>$u,UniformsLib:()=>Ie,UniformsUtils:()=>lp,UnsignedByteType:()=>yi,UnsignedInt101111Type:()=>Uh,UnsignedInt248Type:()=>Cs,UnsignedInt5999Type:()=>Nh,UnsignedIntType:()=>Ui,UnsignedShort4444Type:()=>bl,UnsignedShort5551Type:()=>El,UnsignedShortType:()=>gr,VSMShadowMap:()=>fr,Vector2:()=>K,Vector3:()=>C,Vector4:()=>dt,VectorKeyframeTrack:()=>xa,VideoFrameTexture:()=>Ru,VideoTexture:()=>Ro,WebGL3DRenderTarget:()=>_u,WebGLArrayRenderTarget:()=>xu,WebGLCoordinateSystem:()=>Bi,WebGLCubeRenderTarget:()=>Fa,WebGLRenderTarget:()=>Pt,WebGLRenderer:()=>lc,WebGLUtils:()=>Vg,WebGPUCoordinateSystem:()=>ds,WebXRController:()=>$s,WireframeGeometry:()=>Yo,WrapAroundEnding:()=>Jr,ZeroCurvatureEnding:()=>hs,ZeroFactor:()=>Ad,ZeroSlopeEnding:()=>fs,ZeroStencilOp:()=>y0,createCanvasElement:()=>tp,error:()=>We,getConsoleFunction:()=>$0,log:()=>Qr,setConsoleFunction:()=>J0,warn:()=>Ae,warnOnce:()=>gi});var _d="188",r0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},a0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Mh=1,Md=2,o0=3,l0=0,As=1,Sd=2,fr=3,es=0,di=1,Nt=2,Rs=0,dr=1,ba=2,Sh=3,bh=4,_i=5,c0=6,Dn=100,bd=101,Ed=102,Td=103,wd=104,Ad=200,Wt=201,Rd=202,_l=203,Eh=204,ts=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,co=0,uo=1,ho=2,Xs=3,fo=4,po=5,mo=6,go=7,Ea=0,Bd=1,zd=2,vn=0,Th=1,wh=2,Ah=3,Rh=4,Ta=5,Ch=6,Ph=7,mu="attached",Hd="detached",yl=300,en=301,Nn=302,pr=303,mr=304,Rn=1e3,mi=1001,Yn=1002,Dt=1003,wa=1004,u0=1004,Ml=1005,h0=1005,ot=1006,Ih=1007,f0=1007,Ai=1008,d0=1008,yi=1009,Lh=1010,Dh=1011,gr=1012,Sl=1013,Ui=1014,ri=1015,qt=1016,bl=1017,El=1018,Cs=1020,Nh=35902,Uh=35899,Fh=1021,Aa=1022,vi=1023,dn=1026,xn=1027,vr=1028,Ra=1029,_n=1030,Tl=1031,p0=1032,wl=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Da=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,Hl=37811,Vl=37812,Gl=37813,kl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,Jl=37820,$l=37821,Kl=36492,Ql=36494,jl=36495,ec=36283,tc=36284,Na=36285,ic=36286,Vd=2200,Gd=2201,kd=2202,Zr=2300,vo=2301,so=2302,gu=2303,hs=2400,fs=2401,Jr=2402,nc=2500,Oh=2501,Wd=0,qd=1,Xd=2,Yd=3200,Bh=3201,m0=3202,g0=3203,Un=0,Zd=1,Fn="",$t="srgb",Xi="srgb-linear",$r="linear",Rt="srgb",v0="",x0="rg",_0="ga",y0=0,ro=7680,M0=7681,S0=7682,b0=7683,E0=34055,T0=34056,w0=5386,A0=512,R0=513,C0=514,P0=515,I0=516,L0=517,D0=518,Jd=519,$d=512,Kd=513,Qd=514,zh=515,jd=516,ep=517,Hh=518,Vh=519,sc=35044,On=35048,N0=35040,U0=35045,F0=35049,O0=35041,B0=35046,z0=35050,H0=35042,V0="100",Gh="300 es",Bi=2e3,ds=2001,G0={COMPUTE:"compute",RENDER:"render"},k0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},W0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},q0={TEXTURE_COMPARE:"depthTextureCompare"},X0={NONE:0,SHARED:1,FULL:2};function _v(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Hp(s,e){let t=s.length;for(s.push(e);t>0;){let i=t-1>>1;if(s[i]<=e)break;s[t]=s[i],t=i}s[t]=e}function Vp(s){let e=s[0],t=s.pop(),i=s.length;if(i===0)return e;let n=0,r;for(;(r=2*n+1)<i&&(r+1<i&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[n]=s[r],n=r;return s[n]=t,e}var Y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Y0.Float16Array=Float16Array);function qr(s,e){return new Y0[s](e)}function Z0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){let s=Kr("canvas");return s.style.display="block",s}var Gp={},ps=null;function J0(s){ps=s}function $0(){return ps}function Qr(...s){let e="THREE."+s.shift();ps?ps("log",e,...s):console.log(e,...s)}function K0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ae(...s){s=K0(s);let e="THREE."+s.shift();if(ps)ps("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function We(...s){s=K0(s);let e="THREE."+s.shift();if(ps)ps("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function gi(...s){let e=s.join(" ");e in Gp||(Gp[e]=!0,Ae(...s))}function Q0(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var j0={[co]:co,[ho]:mo,[fo]:fo,[Xs]:po,[uo]:uo,[mo]:ho,[go]:go,[po]:Xs},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kp=1234567,qs=Math.PI/180,Ys=180/Math.PI;function tn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ei[s&255]+Ei[s>>8&255]+Ei[s>>16&255]+Ei[s>>24&255]+"-"+Ei[e&255]+Ei[e>>8&255]+"-"+Ei[e>>16&15|64]+Ei[e>>24&255]+"-"+Ei[t&63|128]+Ei[t>>8&255]+"-"+Ei[t>>16&255]+Ei[t>>24&255]+Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function ip(s,e){return(s%e+e)%e}function yv(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Mv(s,e,t){return s!==e?(t-s)/(e-s):0}function ao(s,e,t){return(1-t)*s+t*e}function Sv(s,e,t,i){return ao(s,e,1-Math.exp(-t*i))}function bv(s,e=1){return e-Math.abs(ip(s,e*2)-e)}function Ev(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Tv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Av(s,e){return s+Math.random()*(e-s)}function Rv(s){return s*(.5-Math.random())}function Cv(s){s!==void 0&&(kp=s);let e=kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pv(s){return s*qs}function Iv(s){return s*Ys}function Lv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Dv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function rc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Nv(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*u,l*h,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*u,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function kh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(s,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return s;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function sp(s,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return s;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var rp={DEG2RAD:qs,RAD2DEG:Ys,generateUUID:tn,clamp:st,euclideanModulo:ip,mapLinear:yv,inverseLerp:Mv,lerp:ao,damp:Sv,pingpong:bv,smoothstep:Ev,smootherstep:Tv,randInt:wv,randFloat:Av,randFloatSpread:Rv,seededRandom:Cv,degToRad:Pv,radToDeg:Iv,isPowerOfTwo:Lv,ceilPowerOfTwo:Dv,floorPowerOfTwo:rc,setQuaternionFromProperEuler:Nv,normalize:sp,denormalize:np},fp=class fp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;var K=fp,Gt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dp=class dp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-r*n),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=n+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bf.copy(this).projectOnVector(e),this.sub(bf)}reflect(e){return this.sub(bf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dp.prototype.isVector3=!0;var C=dp,bf=new C,Wp=new Gt,pp=class pp{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],v=n[0],m=n[3],g=n[6],_=n[1],y=n[4],M=n[7],w=n[2],S=n[5],x=n[8];return r[0]=a*v+o*_+l*w,r[3]=a*m+o*y+l*S,r[6]=a*g+o*M+l*x,r[1]=c*v+u*_+h*w,r[4]=c*m+u*y+h*S,r[7]=c*g+u*M+h*x,r[2]=f*v+d*_+p*w,r[5]=f*m+d*y+p*S,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=t*h+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(n*c-u*i)*v,e[2]=(o*i-n*a)*v,e[3]=f*v,e[4]=(u*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ef.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ef.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ef.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;var lt=pp,Ef=new lt,qp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uv(){let s={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(n.r=Yr(n.r),n.g=Yr(n.g),n.b=Yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fn?$r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Xi]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}var _t=Uv();function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tr,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Kr("canvas")),Tr.width=e.width,Tr.height=e.height;let n=Tr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fv=0,qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Tf(n[a].image)):r.push(Tf(n[a]))}else r=Tf(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Tf(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var vu=class extends qi{constructor(e=null){gi('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},Ov=0,wf=new C,Ot=class s extends zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=mi,n=mi,r=ot,a=Ai,o=vi,l=yi,c=s.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=tn(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Yn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Yn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=yl;Ot.DEFAULT_ANISOTROPY=1;var mp=class mp{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(g+1)/2,S=(u+f)/4,x=(h+v)/4,E=(p+m)/4;return y>M&&y>w?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=S/i,r=x/i):M>w?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=S/n,r=E/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=E/r),this.set(i,n,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;var dt=mp,jr=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ot({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends jr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zs=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xu=class extends Pt{constructor(e=1,t=1,i=1,n={}){super(e,t,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Zs(null,e,t,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Zn=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_u=class extends Pt{constructor(e=1,t=1,i=1,n={}){super(e,t,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Zn(null,e,t,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},yh=class yh{constructor(e,t,i,n,r,a,o,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,u,h,f,d,p,v,m)}set(e,t,i,n,r,a,o,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bv,e,zv)}lookAt(e,t,i){let n=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),as.crossVectors(i,ki),as.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),as.crossVectors(i,ki)),as.normalize(),Mc.crossVectors(ki,as),n[0]=as.x,n[4]=Mc.x,n[8]=ki.x,n[1]=as.y,n[5]=Mc.y,n[9]=ki.y,n[2]=as.z,n[6]=Mc.z,n[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],y=i[7],M=i[11],w=i[15],S=n[0],x=n[4],E=n[8],I=n[12],R=n[1],U=n[5],O=n[9],N=n[13],H=n[2],q=n[6],Z=n[10],X=n[14],Q=n[3],Y=n[7],te=n[11],ce=n[15];return r[0]=a*S+o*R+l*H+c*Q,r[4]=a*x+o*U+l*q+c*Y,r[8]=a*E+o*O+l*Z+c*te,r[12]=a*I+o*N+l*X+c*ce,r[1]=u*S+h*R+f*H+d*Q,r[5]=u*x+h*U+f*q+d*Y,r[9]=u*E+h*O+f*Z+d*te,r[13]=u*I+h*N+f*X+d*ce,r[2]=p*S+v*R+m*H+g*Q,r[6]=p*x+v*U+m*q+g*Y,r[10]=p*E+v*O+m*Z+g*te,r[14]=p*I+v*N+m*X+g*ce,r[3]=_*S+y*R+M*H+w*Q,r[7]=_*x+y*U+M*q+w*Y,r[11]=_*E+y*O+M*Z+w*te,r[15]=_*I+y*N+M*X+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*d-c*f,y=o*d-c*h,M=o*f-l*h,w=a*d-c*u,S=a*f-l*u,x=a*h-o*u;return t*(v*_-m*y+g*M)-i*(p*_-m*w+g*S)+n*(p*y-v*w+g*x)-r*(p*M-v*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*o-i*a,y=t*l-n*a,M=t*c-r*a,w=i*l-n*o,S=i*c-r*o,x=n*c-r*l,E=u*v-h*p,I=u*m-f*p,R=u*g-d*p,U=h*m-f*v,O=h*g-d*v,N=f*g-d*m,H=_*N-y*O+M*U+w*R-S*I+x*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(o*N-l*O+c*U)*q,e[1]=(n*O-i*N-r*U)*q,e[2]=(v*x-m*S+g*w)*q,e[3]=(f*S-h*x-d*w)*q,e[4]=(l*R-a*N-c*I)*q,e[5]=(t*N-n*R+r*I)*q,e[6]=(m*M-p*x-g*y)*q,e[7]=(u*x-f*M+d*y)*q,e[8]=(a*O-o*R+c*E)*q,e[9]=(i*R-t*O-r*E)*q,e[10]=(p*S-v*M+g*_)*q,e[11]=(h*M-u*S-d*_)*q,e[12]=(o*I-a*U-l*E)*q,e[13]=(t*U-i*I+n*E)*q,e[14]=(v*y-p*w-m*_)*q,e[15]=(u*w-h*y+f*_)*q,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,m=a*h,g=o*h,_=l*c,y=l*u,M=l*h,w=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*w,n[1]=(d+M)*w,n[2]=(p-y)*w,n[3]=0,n[4]=(d-M)*S,n[5]=(1-(f+g))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(p+y)*x,n[9]=(m-_)*x,n[10]=(1-(f+v))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(n[0],n[1],n[2]).length(),o=wr.set(n[4],n[5],n[6]).length(),l=wr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,u=1/o,h=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Bi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Bi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Bi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Bi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yh.prototype.isMatrix4=!0;var Ve=yh,wr=new C,on=new Ve,Bv=new C(0,0,0),zv=new C(1,1,1),as=new C,Mc=new C,ki=new C,Yp=new Ve,Zp=new Gt,Hi=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hv=0,Jp=new C,Ar=new Gt,zn=new Ve,Sc=new C,qa=new C,Vv=new C,Gv=new Gt,$p=new C(1,0,0),Kp=new C(0,1,0),Qp=new C(0,0,1),jp={type:"added"},kv={type:"removed"},Rr={type:"childadded",child:null},Af={type:"childremoved",child:null},Rf=!0,Cf=!0,It=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Hi,i=new Gt,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ve},normalMatrix:{value:new lt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Rf,this.matrixWorldAutoUpdate=Cf,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sc.copy(e):Sc.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(qa,Sc,this.up):zn.lookAt(Sc,qa,this.up),this.quaternion.setFromRotationMatrix(zn),n&&(zn.extractRotation(n.matrixWorld),Ar.setFromRotationMatrix(zn),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,Vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Gv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>Mt(Je({},o),{boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>Je({},o)),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cf=e}};It.DEFAULT_UP=new C(0,1,0);var ni=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wv={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Pf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=_t.workingColorSpace){if(e=ip(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Pf(a,r,e+1/3),this.g=Pf(a,r,e),this.b=Pf(a,r,e-1/3)}return _t.colorSpaceToWorking(this,n),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return _t.workingToColorSpace(Ti.copy(this),e),Math.round(st(Ti.r*255,0,255))*65536+Math.round(st(Ti.g*255,0,255))*256+Math.round(st(Ti.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Ti.copy(this),t);let i=Ti.r,n=Ti.g,r=Ti.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-r)/h+(n<r?6:0);break;case n:l=(r-i)/h+2;break;case r:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=$t){_t.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,i=Ti.g,n=Ti.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ln),this.setHSL(ln.h+e,ln.s+t,ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ln),e.getHSL(Ns),ln.s===0&&(ln.h=Ns.h),Ns.s===0&&(Ns.h=ln.h);let i=ao(ln.h,Ns.h,t),n=ao(ln.s,Ns.s,t),r=ao(ln.l,Ns.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new he;he.NAMES=eg;var _o=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},yo=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cn=new C,Hn=new C,If=new C,Vn=new C,Cr=new C,Pr=new C,em=new C,Lf=new C,Df=new C,Nf=new C,Uf=new dt,Ff=new dt,Of=new dt,ms=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),cn.subVectors(e,t),n.cross(cn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){cn.subVectors(n,t),Hn.subVectors(i,t),If.subVectors(e,t);let a=cn.dot(cn),o=cn.dot(Hn),l=cn.dot(If),c=Hn.dot(Hn),u=Hn.dot(If),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Uf.setScalar(0),Ff.setScalar(0),Of.setScalar(0),Uf.fromBufferAttribute(e,t),Ff.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Uf,r.x),a.addScaledVector(Ff,r.y),a.addScaledVector(Of,r.z),a}static isFrontFacing(e,t,i,n){return cn.subVectors(i,t),Hn.subVectors(e,t),cn.cross(Hn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),cn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Cr.subVectors(n,i),Pr.subVectors(r,i),Lf.subVectors(e,i);let l=Cr.dot(Lf),c=Pr.dot(Lf);if(l<=0&&c<=0)return t.copy(i);Df.subVectors(e,n);let u=Cr.dot(Df),h=Pr.dot(Df);if(u>=0&&h<=u)return t.copy(n);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Cr,a);Nf.subVectors(e,r);let d=Cr.dot(Nf),p=Pr.dot(Nf);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Pr,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return em.subVectors(r,n),o=(h-u)/(h-u+(d-p)),t.copy(n).addScaledVector(em,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(i).addScaledVector(Cr,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),Ec.subVectors(this.max,Xa),Ir.subVectors(e.a,Xa),Lr.subVectors(e.b,Xa),Dr.subVectors(e.c,Xa),!Bf(qv,Ir,Lr,Dr,Ec)))return!1;os.subVectors(Lr,Ir),ls.subVectors(Dr,Lr),Us.subVectors(Ir,Dr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Us.z,Us.y,os.z,0,-os.x,ls.z,0,-ls.x,Us.z,0,-Us.x,-os.y,os.x,0,-ls.y,ls.x,0,-Us.y,Us.x,0];return Bf(t,Ir,Lr,Dr,Ec)?(Tc.crossVectors(os,ls),t=[Tc.x,Tc.y,Tc.z],Bf(t,Ir,Lr,Dr,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,bc=new si,Ir=new C,Lr=new C,Dr=new C,os=new C,ls=new C,Us=new C,Xa=new C,Ec=new C,Tc=new C,Fs=new C,qv=[1,0,0,0,1,0,0,0,1];function Bf(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Fs.fromArray(s,r);let o=n.x*Math.abs(Fs.x)+n.y*Math.abs(Fs.y)+n.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Jt=new C,wc=new K,Xv=0,Fe=class extends zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sp(e,this.array)}},yu=class extends Fe{constructor(e,t,i){super(new Int8Array(e),t,i)}},Mu=class extends Fe{constructor(e,t,i){super(new Uint8Array(e),t,i)}},Su=class extends Fe{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},bu=class extends Fe{constructor(e,t,i){super(new Int16Array(e),t,i)}},Ks=class extends Fe{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Eu=class extends Fe{constructor(e,t,i){super(new Int32Array(e),t,i)}},Qs=class extends Fe{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Tu=class extends Fe{constructor(e,t,i){typeof Float16Array!="undefined"?super(new Float16Array(e),t,i):(gi("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,i)),this.isFloat16BufferAttribute=!0}},Pe=class extends Fe{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yv=new si,Ya=new C,zf=new C,Kt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yv.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ya,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(zf)),this.expandByPoint(Ya.copy(e.center).sub(zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zv=0,Ji=new Ve,Hf=new It,Nr=new C,Wi=new si,Za=new si,En=new C,Ac=new C,Rc=new C,Ue=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_v(e)?Qs:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,Wi.min),Rc.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(Wi.min,Za.min),Rc.addVectors(Wi.max,Za.max),Wi.expandByPoint(Ac),Wi.expandByPoint(Rc)):(Wi.expandByPoint(Za.min),Wi.expandByPoint(Za.max))}Wi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(e,c),En.add(Nr)),n=Math.max(n,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new C,l[I]=new C;let u=new C,h=new C,f=new C,d=new K,p=new K,v=new K,m=new C,g=new C;function _(I,R,U){c[I]=c[R]=c[U]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(O),o[I].add(m),o[R].add(m),o[U].add(m),l[I].add(g),l[R].add(g),l[U].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){let U=y[I],O=U.start,N=U.count;for(let H=O,q=Math.min(e.count,O+N);H<q;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new C,w=new C,S=new C,x=new C;function E(I){S.fromBufferAttribute(n,I),x.copy(S);let R=o[I];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,R);let O=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Fe(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Fe(f,u,h)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(n[l]=u,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function tm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=tn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Pi=new C,Jn=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?kh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix4(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyNormalMatrix(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.transformDirection(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Fe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sp(e,this.data.array)}},Vf=new C,Jv=new C,$v=new lt,Oi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Vf.subVectors(i,t).cross(Jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Vf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$v.getNormalMatrix(e),n=this.coplanarPoint(Vf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kv=0,jt=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=dr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=ts,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new he().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new K().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ea=class extends jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Ja=new C,Fr=new C,Or=new C,Br=new K,$a=new K,tg=new Ve,Cc=new C,Ka=new C,Pc=new C,im=new K,Gf=new K,nm=new K,Mo=class extends It{constructor(e=new ea){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new Ue;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gs(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new Jn(i,3,0,!1)),Ur.setAttribute("uv",new Jn(i,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),tg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Ic(Cc.set(-.5,-.5,0),Or,a,Fr,n,r),Ic(Ka.set(.5,-.5,0),Or,a,Fr,n,r),Ic(Pc.set(.5,.5,0),Or,a,Fr,n,r),im.set(0,0),Gf.set(1,0),nm.set(1,1);let o=e.ray.intersectTriangle(Cc,Ka,Pc,!1,Ja);if(o===null&&(Ic(Ka.set(-.5,.5,0),Or,a,Fr,n,r),Gf.set(0,1),o=e.ray.intersectTriangle(Cc,Pc,Ka,!1,Ja),o===null))return;let l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:ms.getInterpolation(Ja,Cc,Ka,Pc,im,Gf,nm,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ic(s,e,t,i,n,r){Br.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?($a.x=r*Br.x-n*Br.y,$a.y=n*Br.x+r*Br.y):$a.copy(Br),s.copy(e),s.x+=$a.x,s.y+=$a.y,s.applyMatrix4(tg)}var Lc=new C,sm=new C,So=class extends It{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,n=t.length;i<n;i++){let r=t[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,i=0){t=Math.abs(t);let n=this.levels,r;for(r=0;r<n.length&&!(t<n[r].distance);r++);return n.splice(r,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let n=t.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,n;for(i=1,n=t.length;i<n;i++){let r=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(r-=r*t[i].hysteresis),e<r)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){Lc.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(Lc);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Lc.setFromMatrixPosition(e.matrixWorld),sm.setFromMatrixPosition(this.matrixWorld);let i=Lc.distanceTo(sm)/e.zoom;t[0].object.visible=!0;let n,r;for(n=1,r=t.length;n<r;n++){let a=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(a-=a*t[n].hysteresis),i>=a)t[n-1].object.visible=!1,t[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&t[n].hysteresis>0){let a=t[n].distance,o=a*(1-Math.min(t[n].hysteresis,1));i>o&&(t[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)t[n].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},kn=new C,kf=new C,Dc=new C,Nc=new C,$n=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){kf.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Nc.copy(this.origin).sub(kf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dc),o=Nc.dot(this.direction),l=-Nc.dot(Dc),c=Nc.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(kf).addScaledVector(Dc,f),d}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);let i=kn.dot(this.direction),n=kn.dot(kn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(u),x,E,I,R,U,O,N,H,q,Z,X,Q;if(M>=w&&M>=S?(I=l,O=h,q=p,Q=g,l>=0?(x=c,E=u,R=f,U=d,N=v,H=m,Z=_,X=y):(x=u,E=c,R=d,U=f,N=m,H=v,Z=y,X=_)):w>=S?(I=c,O=f,q=v,Q=_,c>=0?(x=u,E=l,R=d,U=h,N=m,H=p,Z=y,X=g):(x=l,E=u,R=h,U=d,N=p,H=m,Z=g,X=y)):(I=u,O=d,q=m,Q=y,u>=0?(x=l,E=c,R=h,U=f,N=p,H=v,Z=g,X=_):(x=c,E=l,R=f,U=h,N=v,H=p,Z=_,X=g)),I===0)return null;let Y=x/I,te=E/I,ce=1/I,be=R-Y*O,G=U-te*O,A=N-Y*q,re=H-te*q,Re=Z-Y*Q,Ge=X-te*Q,le=Re*re-Ge*A,qe=be*Ge-G*Re,bt=A*G-re*be;if(n){if(le<0||qe<0||bt<0)return null}else if((le<0||qe<0||bt<0)&&(le>0||qe>0||bt>0))return null;let Xe=le+qe+bt;if(Xe===0)return null;let ct=ce*(le*O+qe*q+bt*Q);return(Xe>0?ct<0:ct>0)?null:this.at(ct/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rm=new Ve,Os=new $n,Uc=new Kt,am=new C,Fc=new C,Oc=new C,Bc=new C,om=new C,lm=new C,cm=new C,zc=new K,Hc=new K,Vc=new K,Wf=new dt,Gc=new dt,um=new C,kc=new C,Be=class extends It{constructor(e=new Ue,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],a=n.morphAttributes[e],o=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Gc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Wf.fromBufferAttribute(a[c],t),o?Gc.addScaledVector(Wf,h):Gc.addScaledVector(Wf.sub(i),h))}i.add(Gc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Uc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Uc,am)===null||Os.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(rm.copy(r).invert(),Os.copy(e.ray).applyMatrix4(rm),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let S=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);n=Wc(this,g,e,i,c,u,h,S,x,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);n=Wc(this,a,e,i,c,u,h,_,y,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let S=M,x=M+1,E=M+2;n=Wc(this,g,e,i,c,u,h,S,x,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,y=m+1,M=m+2;n=Wc(this,a,e,i,c,u,h,_,y,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Qv(s,e,t,i,n,r,a,o){let l;if(e.side===di?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===es,o),l===null)return null;kc.copy(o),kc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(kc);return c<t.near||c>t.far?null:{distance:c,point:kc.clone(),object:s}}function Wc(s,e,t,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Fc),s.getVertexAttribute("position",l,Oc),s.getVertexAttribute("position",c,Bc);let u=Qv(s,e,t,i,Fc,Oc,Bc,um);if(u){let h=new C;ms.getBarycoord(um,Fc,Oc,Bc,h),n&&(s.getVertexAttribute("uv",o,zc),s.getVertexAttribute("uv",l,Hc),s.getVertexAttribute("uv",c,Vc),u.uv=new K().addScaledVector(zc,h.x).addScaledVector(Hc,h.y).addScaledVector(Vc,h.z)),r&&(s.getVertexAttribute("uv1",o,zc),s.getVertexAttribute("uv1",l,Hc),s.getVertexAttribute("uv1",c,Vc),u.uv1=new K().addScaledVector(zc,h.x).addScaledVector(Hc,h.y).addScaledVector(Vc,h.z)),a&&(s.getVertexAttribute("normal",o,om),s.getVertexAttribute("normal",l,lm),s.getVertexAttribute("normal",c,cm),u.normal=new C().addScaledVector(om,h.x).addScaledVector(lm,h.y).addScaledVector(cm,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new C,materialIndex:0};ms.getNormal(Fc,Oc,Bc,f.normal),u.face=f,u.barycoord=h}return u}var Qa=new dt,hm=new dt,fm=new dt,dm=new dt,ja=new dt,qc=new C,qf=new Kt,pm=new Ve,Xf=new $n,bo=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qc),this.boundingSphere.expandByPoint(qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qf.copy(this.boundingSphere),qf.applyMatrix4(n),e.ray.intersectsSphere(qf)!==!1&&(pm.copy(n).invert(),Xf.copy(e.ray).applyMatrix4(pm),!(this.boundingBox!==null&&Xf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ja.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ja),i.x=ja.x,i.y=ja.y,i.z=ja.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;hm.fromBufferAttribute(n.attributes.skinIndex,e),fm.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Qa.copy(t),t.set(0,0,0,0)):(Qa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fm.getComponent(r);if(a!==0){let o=hm.getComponent(r);dm.copy(Qa).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(dm,a)}}return t.isVector4&&(t.w=Qa.w),t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qt=class extends Ot{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Dt,u=Dt,h,f){super(null,a,o,l,c,u,n,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new Ve,jv=new Ve,Eo=class s{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jv;mm.multiplyMatrices(o,t[r]),mm.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Qt(t,e,e,vi,ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ae("Skeleton: No bone found with UUID:",r),a=new ta),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},ai=class extends Fe{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Ve,gm=new Ve,Xc=[],vm=new si,ex=new Ve,eo=new Be,to=new Kt,To=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),vm.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),to.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,zr),gm.multiplyMatrices(i,zr),eo.matrixWorld=gm,eo.raycast(e,Xc);for(let a=0,o=Xc.length;a<o;a++){let l=Xc[a];l.instanceId=r,l.object=this,t.push(l)}Xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qt(new Float32Array(n*this.count),n,this.count,vr,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Kt,tx=new K(.5,.5),Yc=new C,Cn=class{constructor(e=new Oi,t=new Oi,i=new Oi,n=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(n[0].setComponents(c-a,d-u,g-p,w-_).normalize(),n[1].setComponents(c+a,d+u,g+p,w+_).normalize(),n[2].setComponents(c+o,d+h,g+v,w+y).normalize(),n[3].setComponents(c-o,d-h,g-v,w-y).normalize(),i)n[4].setComponents(l,f,m,M).normalize(),n[5].setComponents(c-l,d-f,g-m,w-M).normalize();else if(n[4].setComponents(c-l,d-f,g-m,w-M).normalize(),t===Bi)n[5].setComponents(c+l,d+f,g+m,w+M).normalize();else if(t===ds)n[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=tx.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Yc.x=n.normal.x>0?e.max.x:e.min.x,Yc.y=n.normal.y>0?e.max.y:e.min.y,Yc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new Ve,ia=class s{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Cn),i[n].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Cn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};function ix(s,e){return s-e}function nx(s,e){return s.z-e.z}function sx(s,e){return e.z-s.z}var od=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Fi=new Ve,rx=new he(1,1,1),ax=new Cn,ox=new ia,Zc=new si,Tn=new Kt,Yf=new C,_m=new C,ym=new C,lx=new C,Zf=new od,wi=new Be,Jc=[];function cx(s,e,t=0){let i=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*i);e.needsUpdate=!0}function wn(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let i=0;i<t;i++)e[i]=s[i]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var wo=class extends Be{constructor(e,t,i=t*2,n){super(new Ue,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,i=t[e-1];return i===void 0&&(i=this._createIndirectTexture(),t[e-1]=i),i}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Qt(t,e,e,Ra,Ui)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Qt(t,e,e,vi,ri);this._matricesTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Qt(t,e,e,vi,ri);i.colorSpace=_t.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(i*l),h=new Fe(u,l,c);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);t.setIndex(new Fe(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=e.getAttribute(i),r=t.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,n=t.length;i<n;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Fi),this.getBoundingBoxAt(r,Zc).applyMatrix4(Fi),e.union(Zc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,n=t.length;i<n;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Fi),this.getBoundingSphereAt(r,Tn).applyMatrix4(Fi),e.union(Tn)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=Vp(this._availableInstanceIds),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Fi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(rx.toArray(a.image.data,n*4),a.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?a.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Vp(this._availableGeometryIds),r[l]=n):(l=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(l,e),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(n&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let h=t.getAttribute(u),f=i.getAttribute(u);cx(h,f,l);let d=h.itemSize;for(let p=h.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(n){let u=o.indexStart,h=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(u+f,l+a.getX(f));for(let f=a.count,d=h;f<d;f++)r.setX(u+f,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=n?o.indexStart:o.vertexStart,o.count=n?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===e&&this.deleteInstance(n);return t[e].active=!1,Hp(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Hp(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,n=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=n[a],c=i[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=c,d=r.index,p=d.array,v=e-h;for(let m=u;m<u+f;m++)p[m]=p[m]+v;d.array.copyWithin(t,u,u+f),d.addUpdateRange(t,f),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,f=r.attributes;for(let d in f){let p=f[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,u*m,(u+h)*m),p.addUpdateRange(e*m,h*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[e];if(n.boundingBox===null){let r=new si,a=i.index,o=i.attributes.position;for(let l=n.start,c=n.start+n.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(Yf.fromBufferAttribute(o,u))}n.boundingBox=r}return t.copy(n.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[e];if(n.boundingSphere===null){let r=new Kt;this.getBoundingBoxAt(e,Zc),Zc.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let c=n.start,u=n.start+n.count;c<u;c++){let h=c;a&&(h=a.getX(h)),Yf.fromBufferAttribute(o,h),l=Math.max(l,r.center.distanceToSquared(Yf))}r.radius=Math.sqrt(l),n.boundingSphere=r}return t.copy(n.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,n=this._matricesTexture.image.data;return t.toArray(n,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(ix);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let n=new Int32Array(e),r=new Int32Array(e);wn(this._multiDrawCounts,n),wn(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);wn(this._mergedDrawCounts,a),wn(this._mergedDrawStarts,o),wn(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,u=this._matricesTexture,h=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),wn(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),wn(u.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),wn(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(r));let a=this.geometry;r.index&&wn(r.index.array,a.index.array);for(let o in r.attributes)wn(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Tn.copy(this.boundingSphere),Tn.applyMatrix4(r),e.ray.intersectsSphere(Tn)!==!1){wi.material=this.material,wi.geometry.index=a.index,wi.geometry.attributes=a.attributes,wi.geometry.boundingBox===null&&(wi.geometry.boundingBox=new si),wi.geometry.boundingSphere===null&&(wi.geometry.boundingSphere=new Kt);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,u=n[c];wi.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,wi.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,wi.geometry.boundingBox),this.getBoundingSphereAt(c,wi.geometry.boundingSphere),wi.raycast(e,Jc);for(let h=0,f=Jc.length;h<f;h++){let d=Jc[h];d.object=this,d.batchId=o,t.push(d)}Jc.length=0}wi.material=null,wi.geometry.index=null,wi.geometry.attributes={},wi.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(i=>Mt(Je({},i),{boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>Je({},i)),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,i,n="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,h=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,_=e.isArrayCamera?ox:ax;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(Fi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Fi,e.coordinateSystem,e.reversedDepth)));let y=0,M=0;if(this.sortObjects){Fi.copy(this.matrixWorld).invert(),_m.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Fi),ym.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Fi);for(let x=0,E=c.length;x<E;x++)if(c[x].visible&&c[x].active){let I=c[x].geometryIndex;this.getMatrixAt(x,Fi),this.getBoundingSphereAt(I,Tn).applyMatrix4(Fi);let R=!1;if(m&&(R=!_.intersectsSphere(Tn)),!R){let U=v[I],O=lx.subVectors(Tn.center,_m).dot(ym);Zf.push(U.start,U.count,O,x)}}let w=Zf.list,S=this.customSort;S===null?w.sort(i.transparent?sx:nx):S.call(this,w,e);for(let x=0,E=w.length;x<E;x++){let I=w[x],R=I.start*o*l,U=I.count*l;n==="merged"?M>0&&f[M-1]===R&&d[M-1]===U?p[M-1]++:(f[M]=R,d[M]=U,p[M]=1,M++):(u[y]=R,h[y]=U),g[y]=I.index,y++}Zf.reset()}else for(let w=0,S=c.length;w<S;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,E=!1;if(m&&(this.getMatrixAt(w,Fi),this.getBoundingSphereAt(x,Tn).applyMatrix4(Fi),E=!_.intersectsSphere(Tn)),!E){let I=v[x],R=I.start*o*l,U=I.count*l;n==="merged"?M>0&&f[M-1]===R&&d[M-1]===U?p[M-1]++:(f[M]=R,d[M]=U,p[M]=1,M++):(u[y]=R,h[y]=U),g[y]=w,y++}}r.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,i,n,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,n,r)}onBeforeShadow(e,t,i,n,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(n,r,a)}},fi=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wu=new C,Au=new C,Mm=new Ve,io=new $n,$c=new Kt,Jf=new C,Sm=new C,pn=class extends It{constructor(e=new Ue,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)wu.fromBufferAttribute(t,n-1),Au.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=wu.distanceTo(Au);e.setAttribute("lineDistance",new Pe(i,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(n),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Mm.copy(n).invert(),io.copy(e.ray).applyMatrix4(Mm);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),y=Kc(this,e,io,l,g,_,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=Kc(this,e,io,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=Kc(this,e,io,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Kc(this,e,io,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(wu.fromBufferAttribute(o,n),Au.fromBufferAttribute(o,r),t.distanceSqToSegment(wu,Au,Jf,Sm)>i)return;Jf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jf);if(!(c<e.near||c>e.far))return{distance:c,point:Sm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var bm=new C,Em=new C,Ii=class extends pn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)bm.fromBufferAttribute(t,n),Em.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+bm.distanceTo(Em);e.setAttribute("lineDistance",new Pe(i,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends pn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},na=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tm=new Ve,ld=new $n,Qc=new Kt,jc=new C,js=class extends It{constructor(e=new Ue,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(n),Qc.radius+=r,e.ray.intersectsSphere(Qc)===!1)return;Tm.copy(n).invert(),ld.copy(e.ray).applyMatrix4(Tm);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);jc.fromBufferAttribute(h,m),wm(jc,m,l,n,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)jc.fromBufferAttribute(h,p),wm(jc,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wm(s,e,t,i,n,r,a){let o=ld.distanceSqToPoint(s);if(o<t){let l=new C;ld.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends Ot{constructor(e,t,i,n,r=ot,a=ot,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Ru=class extends Ro{constructor(e,t,i,n,r,a,o,l){super({},e,t,i,n,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},sa=class extends Ot{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Dt,this.minFilter=Dt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this}},er=class extends Ot{constructor(e=[],t,i,n,r,a,o,l,c,u,h,f){super(null,a,o,l,c,u,n,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Cu=class extends er{constructor(e,t,i,n,r,a){super(e,t,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=mi,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pu=class extends er{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,en),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},vs=class extends Ot{constructor(e=[],t=en,i,n,r,a,o,l,c,u){super(e,t,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Ot{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Iu=class extends Ot{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=e?e.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Qi=class extends Ot{constructor(e,t,i=Ui,n,r,a,o=Dt,l=Dt,c,u=dn,h=1){if(u!==dn&&u!==xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Qi{constructor(e,t=Ui,i=en,n,r,a=Dt,o=Dt,l,c=dn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Li=class s extends Ue{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2));function p(v,m,g,_,y,M,w,S,x,E,I){let R=M/x,U=w/E,O=M/2,N=w/2,H=S/2,q=x+1,Z=E+1,X=0,Q=0,Y=new C;for(let te=0;te<Z;te++){let ce=te*U-N;for(let be=0;be<q;be++){let G=be*R-O;Y[v]=G*_,Y[m]=ce*y,Y[g]=H,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(be/x),h.push(1-te/E),X+=1}}for(let te=0;te<E;te++)for(let ce=0;ce<x;ce++){let be=f+ce+q*te,G=f+ce+q*(te+1),A=f+(ce+1)+q*(te+1),re=f+(ce+1)+q*te;l.push(be,G,re),l.push(G,A,re),Q+=6}o.addGroup(d,Q,I),d+=Q,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Yi=class s extends Ue{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=i*2+r,v=n+1,m=new C,g=new C;for(let _=0;_<=p;_++){let y=0,M=0,w=0,S=0;if(_<=i){let I=_/i,R=I*Math.PI/2;M=-u-e*Math.cos(R),w=e*Math.sin(R),S=-e*Math.cos(R),y=I*h}else if(_<=i+r){let I=(_-i)/r;M=-u+I*t,w=e,S=0,y=h+I*f}else{let I=(_-i-r)/i,R=I*Math.PI/2;M=u+e*Math.sin(R),w=e*Math.cos(R),S=e*Math.sin(R),y=h+f+I*h}let x=Math.max(0,Math.min(1,y/d)),E=0;_===0?E=-.5/n:_===p&&(E=.5/n);for(let I=0;I<=n;I++){let R=I/n,U=R*Math.PI*2,O=Math.sin(U),N=Math.cos(U);g.x=-w*N,g.y=M,g.z=w*O,o.push(g.x,g.y,g.z),m.set(-w*N,S,w*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+E,x)}if(_>0){let I=(_-1)*v;for(let R=0;R<n;R++){let U=I+R,O=I+R+1,N=_*v+R,H=_*v+R+1;a.push(U,O,N),a.push(O,H,N)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Co=class s extends Ue{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,u=new K;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*n;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class s extends Ue{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function _(){let M=new C,w=new C,S=0,x=(t-e)/i;for(let E=0;E<=r;E++){let I=[],R=E/r,U=R*(t-e)+e;for(let O=0;O<=n;O++){let N=O/n,H=N*l+o,q=Math.sin(H),Z=Math.cos(H);w.x=U*q,w.y=-R*i+m,w.z=U*Z,h.push(w.x,w.y,w.z),M.set(q,x,Z).normalize(),f.push(M.x,M.y,M.z),d.push(N,1-R),I.push(p++)}v.push(I)}for(let E=0;E<n;E++)for(let I=0;I<r;I++){let R=v[I][E],U=v[I+1][E],O=v[I+1][E+1],N=v[I][E+1];(e>0||I!==0)&&(u.push(R,U,N),S+=3),(t>0||I!==r-1)&&(u.push(U,O,N),S+=3)}c.addGroup(g,S,0),g+=S}function y(M){let w=p,S=new K,x=new C,E=0,I=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=n;O++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let U=p;for(let O=0;O<=n;O++){let H=O/n*l+o,q=Math.cos(H),Z=Math.sin(H);x.x=I*Z,x.y=m*R,x.z=I*q,h.push(x.x,x.y,x.z),f.push(0,R,0),S.x=q*.5+.5,S.y=Z*.5*R+.5,d.push(S.x,S.y),p++}for(let O=0;O<n;O++){let N=w+O,H=U+O;M===!0?u.push(H,H+1,N):u.push(H+1,H,N),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class s extends oi{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kn=class s extends Ue{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new C,M=new C,w=new C;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],M),d(t[S+2],w),l(y,M,w,_)}function l(_,y,M,w){let S=w+1,x=[];for(let E=0;E<=S;E++){x[E]=[];let I=_.clone().lerp(M,E/S),R=y.clone().lerp(M,E/S),U=S-E;for(let O=0;O<=U;O++)O===0&&E===S?x[E][O]=I:x[E][O]=I.clone().lerp(R,O/U)}for(let E=0;E<S;E++)for(let I=0;I<2*(S-E)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[E][R+1]),f(x[E+1][R]),f(x[E][R])):(f(x[E][R+1]),f(x[E+1][R+1]),f(x[E+1][R]))}}function c(_){let y=new C;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let _=new C;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],w=a[_+4],S=Math.max(y,M,w),x=Math.min(y,M,w);S>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function p(){let _=new C,y=new C,M=new C,w=new C,S=new K,x=new K,E=new K;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),w.copy(_).add(y).add(M).divideScalar(3);let U=m(w);v(S,R+0,_,U),v(x,R+2,y,U),v(E,R+4,M,U)}}function v(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Po=class s extends Kn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},eu=new C,tu=new C,$f=new C,iu=new ms,Io=class extends Ue{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(qs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=iu;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),iu.getNormal($f),h[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,h[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,h[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,M=h[_],w=h[y],S=iu[u[_]],x=iu[u[y]],E=`${M}_${w}`,I=`${w}_${M}`,R=f.get(I);R?($f.dot(R.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(x.x,x.y,x.z)),f.set(I,null)):f.has(E)||f.set(E,{index0:c[_],index1:c[y],normal:$f.clone()})}}for(let p of f.values())if(p){let{index0:v,index1:m}=p;eu.fromBufferAttribute(o,v),tu.fromBufferAttribute(o,m),d.push(eu.x,eu.y,eu.z),d.push(tu.x,tu.y,tu.z)}this.setAttribute("position",new Pe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let u=i[n],f=i[n+1]-u,d=(a-u)/f;return(n+d)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new K:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Ve;for(let d=0;d<=e;d++){let p=d/e;n[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends Vi{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new K){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends tr{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ap(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var Am=new C,Rm=new C,Kf=new ap,Qf=new ap,jf=new ap,Do=class extends Vi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%r]:(Rm.subVectors(n[0],n[1]).add(n[0]),c=Rm);let h=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?u=n[(o+2)%r]:(Am.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=Am),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Kf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),Qf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),jf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Kf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Qf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Kf.calc(l),Qf.calc(l),jf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cm(s,e,t,i,n){let r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function ux(s,e){let t=1-s;return t*t*e}function hx(s,e){return 2*(1-s)*s*e}function fx(s,e){return s*s*e}function oo(s,e,t,i){return ux(s,e)+hx(s,t)+fx(s,i)}function dx(s,e){let t=1-s;return t*t*t*e}function px(s,e){let t=1-s;return 3*t*t*s*e}function mx(s,e){return 3*(1-s)*s*s*e}function gx(s,e){return s*s*s*e}function lo(s,e,t,i,n){return dx(s,e)+px(s,t)+mx(s,i)+gx(s,n)}var oa=class extends Vi{constructor(e=new K,t=new K,i=new K,n=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new K){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,n.x,r.x,a.x,o.x),lo(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Vi{constructor(e=new C,t=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,n.x,r.x,a.x,o.x),lo(e,n.y,r.y,a.y,o.y),lo(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Vi{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Vi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Vi{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,n.x,r.x,a.x),oo(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Vi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,n.x,r.x,a.x),oo(e,n.y,r.y,a.y),oo(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(Cm(o,l.x,c.x,u.x,h.x),Cm(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Do,CubicBezierCurve:oa,CubicBezierCurve3:No,EllipseCurve:tr,LineCurve:la,LineCurve3:Uo,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ua,SplineCurve:ha}),Fo=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Lu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ys=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new la(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new ca(this.currentPoint.clone(),new K(e,t),new K(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new oa(this.currentPoint.clone(),new K(e,t),new K(i,n),new K(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let c=new tr(e,t,i,n,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ms=class extends ys{constructor(e){super(e),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ys().fromJSON(n))}return this}};function vx(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=ig(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Sx(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,h=l;for(let f=t;f<n;f+=t){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Oo(r,a,t,o,l,c,0),a}function ig(s,e,t,i,n){let r;if(n===Dx(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=Pm(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Pm(a/i|0,s[a],s[a+1],r);return r&&fa(r,r.next)&&(zo(r),r=r.next),r}function ir(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(fa(t,t.next)||Vt(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Oo(s,e,t,i,n,r,a){if(!s)return;!a&&r&&Ax(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?_x(s,i,n,r):xx(s)){e.push(l.i,s.i,c.i),zo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=yx(ir(s),e),Oo(s,e,t,i,n,r,2)):a===2&&Mx(s,e,t,i,n,r):Oo(ir(s),e,t,i,n,r,1);break}}}function xx(s){let e=s.prev,t=s,i=s.next;if(Vt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(n,r,a),h=Math.min(o,l,c),f=Math.max(n,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&no(n,o,r,l,a,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _x(s,e,t,i){let n=s.prev,r=s,a=s.next;if(Vt(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,u=n.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),m=Math.max(u,h,f),g=cd(d,p,e,t,i),_=cd(v,m,e,t,i),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&no(o,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&no(o,u,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&no(o,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&no(o,u,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function yx(s,e){let t=s;do{let i=t.prev,n=t.next.next;!fa(i,n)&&sg(i,t,t.next,n)&&Bo(i,n)&&Bo(n,i)&&(e.push(i.i,t.i,n.i),zo(t),zo(t.next),t=s=n),t=t.next}while(t!==s);return ir(t)}function Mx(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Px(a,o)){let l=rg(a,o);a=ir(a,a.next),l=ir(l,l.next),Oo(a,e,t,i,n,r,0),Oo(l,e,t,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Sx(s,e,t,i){let n=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:s.length,c=ig(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Cx(c))}n.sort(bx);for(let r=0;r<n.length;r++)t=Ex(n[r],t);return t}function bx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function Ex(s,e){let t=Tx(s,e);if(!t)return e;let i=rg(t,s);return ir(i,i.next),ir(t,t.next)}function Tx(s,e){let t=e,i=s.x,n=s.y,r=-1/0,a;if(fa(s,t))return t;do{if(fa(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let h=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ng(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let h=Math.abs(n-t.y)/(i-t.x);Bo(t,s)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&wx(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function wx(s,e){return Vt(s.prev,s,e.prev)<0&&Vt(e.next,s,s.next)<0}function Ax(s,e,t,i){let n=s;do n.z===0&&(n.z=cd(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Rx(n)}function Rx(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,t*=2}while(e>1);return s}function cd(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Cx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ng(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function no(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&ng(s,e,t,i,n,r,a,o)}function Px(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ix(s,e)&&(Bo(s,e)&&Bo(e,s)&&Lx(s,e)&&(Vt(s.prev,s,e.prev)||Vt(s,e.prev,e))||fa(s,e)&&Vt(s.prev,s,s.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function fa(s,e){return s.x===e.x&&s.y===e.y}function sg(s,e,t,i){let n=su(Vt(s,e,t)),r=su(Vt(s,e,i)),a=su(Vt(t,i,s)),o=su(Vt(t,i,e));return!!(n!==r&&a!==o||n===0&&nu(s,t,e)||r===0&&nu(s,i,e)||a===0&&nu(t,s,i)||o===0&&nu(t,e,i))}function nu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function su(s){return s>0?1:s<0?-1:0}function Ix(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Bo(s,e){return Vt(s.prev,s,s.next)<0?Vt(s,e,s.next)>=0&&Vt(s,s.prev,e)>=0:Vt(s,e,s.prev)<0||Vt(s,s.next,e)<0}function Lx(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function rg(s,e){let t=ud(s.i,s.x,s.y),i=ud(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pm(s,e,t,i){let n=ud(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function zo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ud(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(s,e,t,i){let n=0;for(let r=e,a=t-i;r<t;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var hd=class{static triangulate(e,t,i=2){return vx(e,t,i)}},$i=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Im(e),Lm(i,e);let a=e.length;t.forEach(Im);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Lm(i,t[l]);let o=hd.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Im(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Lm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ho=class s extends Ue{constructor(e=new Ms([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pe(n,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Nx,y,M=!1,w,S,x,E;if(g){y=g.getSpacedPoints(u),M=!0,f=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,ne),S=new C,x=new C,E=new C}f||(m=0,d=0,p=0,v=0);let I=o.extractPoints(c),R=I.shape,U=I.holes;!$i.isClockWise(R)&&(R=R.reverse());for(let ne=0,xe=U.length;ne<xe;ne++){let fe=U[ne];$i.isClockWise(fe)&&(U[ne]=fe.reverse())}function N(ne){let fe=10000000000000001e-36,Le=ne[0];for(let Me=1;Me<=ne.length;Me++){let rt=Me%ne.length,Ye=ne[rt],at=Ye.x-Le.x,xt=Ye.y-Le.y,ze=at*at+xt*xt,F=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Le.x),Math.abs(Le.y)),Et=fe*F*F;if(ze<=Et){ne.splice(rt,1),Me--;continue}Le=Ye}}N(R),U.forEach(N);let H=U.length,q=R;for(let ne=0;ne<H;ne++){let xe=U[ne];R=R.concat(xe)}function Z(ne,xe,fe){return xe||We("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(xe,fe)}let X=R.length;function Q(ne,xe,fe){let Le,Me,rt,Ye=ne.x-xe.x,at=ne.y-xe.y,xt=fe.x-ne.x,ze=fe.y-ne.y,F=Ye*Ye+at*at,Et=Ye*ze-at*xt;if(Math.abs(Et)>Number.EPSILON){let ft=Math.sqrt(F),Tt=Math.sqrt(xt*xt+ze*ze),ue=xe.x-at/ft,Ut=xe.y+Ye/ft,$e=fe.x-ze/Tt,tt=fe.y+xt/Tt,P=(($e-ue)*ze-(tt-Ut)*xt)/(Ye*ze-at*xt);Le=ue+Ye*P-ne.x,Me=Ut+at*P-ne.y;let T=Le*Le+Me*Me;if(T<=2)return new K(Le,Me);rt=Math.sqrt(T/2)}else{let ft=!1;Ye>Number.EPSILON?xt>Number.EPSILON&&(ft=!0):Ye<-Number.EPSILON?xt<-Number.EPSILON&&(ft=!0):Math.sign(at)===Math.sign(ze)&&(ft=!0),ft?(Le=-at,Me=Ye,rt=Math.sqrt(F)):(Le=Ye,Me=at,rt=Math.sqrt(F/2))}return new K(Le/rt,Me/rt)}let Y=[];for(let ne=0,xe=q.length,fe=xe-1,Le=ne+1;ne<xe;ne++,fe++,Le++)fe===xe&&(fe=0),Le===xe&&(Le=0),Y[ne]=Q(q[ne],q[fe],q[Le]);let te=[],ce,be=Y.concat();for(let ne=0,xe=H;ne<xe;ne++){let fe=U[ne];ce=[];for(let Le=0,Me=fe.length,rt=Me-1,Ye=Le+1;Le<Me;Le++,rt++,Ye++)rt===Me&&(rt=0),Ye===Me&&(Ye=0),ce[Le]=Q(fe[Le],fe[rt],fe[Ye]);te.push(ce),be=be.concat(ce)}let G;if(m===0)G=$i.triangulateShape(q,U);else{let ne=[],xe=[];for(let fe=0;fe<m;fe++){let Le=fe/m,Me=d*Math.cos(Le*Math.PI/2),rt=p*Math.sin(Le*Math.PI/2)+v;for(let Ye=0,at=q.length;Ye<at;Ye++){let xt=Z(q[Ye],Y[Ye],rt);qe(xt.x,xt.y,-Me),Le===0&&ne.push(xt)}for(let Ye=0,at=H;Ye<at;Ye++){let xt=U[Ye];ce=te[Ye];let ze=[];for(let F=0,Et=xt.length;F<Et;F++){let ft=Z(xt[F],ce[F],rt);qe(ft.x,ft.y,-Me),Le===0&&ze.push(ft)}Le===0&&xe.push(ze)}}G=$i.triangulateShape(ne,xe)}let A=G.length,re=p+v;for(let ne=0;ne<X;ne++){let xe=f?Z(R[ne],be[ne],re):R[ne];M?(x.copy(w.normals[0]).multiplyScalar(xe.x),S.copy(w.binormals[0]).multiplyScalar(xe.y),E.copy(y[0]).add(x).add(S),qe(E.x,E.y,E.z)):qe(xe.x,xe.y,0)}for(let ne=1;ne<=u;ne++)for(let xe=0;xe<X;xe++){let fe=f?Z(R[xe],be[xe],re):R[xe];M?(x.copy(w.normals[ne]).multiplyScalar(fe.x),S.copy(w.binormals[ne]).multiplyScalar(fe.y),E.copy(y[ne]).add(x).add(S),qe(E.x,E.y,E.z)):qe(fe.x,fe.y,h/u*ne)}for(let ne=m-1;ne>=0;ne--){let xe=ne/m,fe=d*Math.cos(xe*Math.PI/2),Le=p*Math.sin(xe*Math.PI/2)+v;for(let Me=0,rt=q.length;Me<rt;Me++){let Ye=Z(q[Me],Y[Me],Le);qe(Ye.x,Ye.y,h+fe)}for(let Me=0,rt=U.length;Me<rt;Me++){let Ye=U[Me];ce=te[Me];for(let at=0,xt=Ye.length;at<xt;at++){let ze=Z(Ye[at],ce[at],Le);M?qe(ze.x,ze.y+y[u-1].y,y[u-1].x+fe):qe(ze.x,ze.y,h+fe)}}}Re(),Ge();function Re(){let ne=n.length/3;if(f){let xe=0,fe=X*xe;for(let Le=0;Le<A;Le++){let Me=G[Le];bt(Me[2]+fe,Me[1]+fe,Me[0]+fe)}xe=u+m*2,fe=X*xe;for(let Le=0;Le<A;Le++){let Me=G[Le];bt(Me[0]+fe,Me[1]+fe,Me[2]+fe)}}else{for(let xe=0;xe<A;xe++){let fe=G[xe];bt(fe[2],fe[1],fe[0])}for(let xe=0;xe<A;xe++){let fe=G[xe];bt(fe[0]+X*u,fe[1]+X*u,fe[2]+X*u)}}i.addGroup(ne,n.length/3-ne,0)}function Ge(){let ne=n.length/3,xe=0;le(q,xe),xe+=q.length;for(let fe=0,Le=U.length;fe<Le;fe++){let Me=U[fe];le(Me,xe),xe+=Me.length}i.addGroup(ne,n.length/3-ne,1)}function le(ne,xe){let fe=ne.length;for(;--fe>=0;){let Le=fe,Me=fe-1;Me<0&&(Me=ne.length-1);for(let rt=0,Ye=u+m*2;rt<Ye;rt++){let at=X*rt,xt=X*(rt+1),ze=xe+Le+at,F=xe+Me+at,Et=xe+Me+xt,ft=xe+Le+xt;Xe(ze,F,Et,ft)}}}function qe(ne,xe,fe){l.push(ne),l.push(xe),l.push(fe)}function bt(ne,xe,fe){ct(ne),ct(xe),ct(fe);let Le=n.length/3,Me=_.generateTopUV(i,n,Le-3,Le-2,Le-1);et(Me[0]),et(Me[1]),et(Me[2])}function Xe(ne,xe,fe,Le){ct(ne),ct(xe),ct(Le),ct(xe),ct(fe),ct(Le);let Me=n.length/3,rt=_.generateSideWallUV(i,n,Me-6,Me-3,Me-2,Me-1);et(rt[0]),et(rt[1]),et(rt[3]),et(rt[1]),et(rt[2]),et(rt[3])}function ct(ne){n.push(l[ne*3+0]),n.push(l[ne*3+1]),n.push(l[ne*3+2])}function et(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ux(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Lu[n.type]().fromJSON(n)),new s(i,e.options)}},Nx={generateTopUV:function(s,e,t,i,n){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[n*3],u=e[n*3+1];return[new K(r,a),new K(o,l),new K(c,u)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[n*3],d=e[n*3+1],p=e[n*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new K(a,1-l),new K(c,1-h),new K(f,1-p),new K(v,1-g)]:[new K(o,1-l),new K(u,1-h),new K(d,1-p),new K(m,1-g)]}};function Ux(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class s extends Kn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Vo=class s extends Ue{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=st(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new C,f=new K,d=new C,p=new C,v=new C,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let y=i+_*u*n,M=Math.sin(y),w=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*w,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let x=l[3*S+0]*M,E=l[3*S+1],I=l[3*S+0]*w;c.push(x,E,I)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,w=M,S=M+e.length,x=M+e.length+1,E=M+1;r.push(w,S,E),r.push(x,E,S)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},da=class s extends Kn{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Zi=class s extends Ue{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*h-r;p.push(M,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;d.push(y,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},sr=class s extends Ue{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/n,d=new C,p=new K;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,y=_,M=_+i+1,w=_+i+2,S=_+1;o.push(y,M,S),o.push(M,w,S)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Go=class s extends Ue{constructor(e=new Ms([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Pe(n,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(u){let h=n.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;$i.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];$i.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=$i.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+h,M=_[1]+h,w=_[2]+h;i.push(y,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fx(t,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}};function Fx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,i=s.length;t<i;t++){let n=s[t];e.shapes.push(n.uuid)}else e.shapes.push(s.uuid);return e}var Pn=class s extends Ue{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new C,f=new C,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],y=g/i,M=a+y*o,w=e*Math.cos(M),S=Math.sqrt(e*e-w*w),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let I=E/t,R=n+I*r;h.x=-S*Math.cos(R),h.y=w,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-y),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=u[g][_+1],M=u[g][_],w=u[g+1][_],S=u[g+1][_+1];(g!==0||a>0)&&d.push(y,M,S),(g!==i-1||l<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ko=class s extends Kn{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Wo=class s extends Ue{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],h=[],f=new C,d=new C,p=new C;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let _=g/n*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/n),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,_=(n+1)*(v-1)+m-1,y=(n+1)*(v-1)+m,M=(n+1)*v+m;l.push(g,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},qo=class s extends Ue{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],u=[],h=new C,f=new C,d=new C,p=new C,v=new C,m=new C,g=new C;for(let y=0;y<=i;++y){let M=y/i*r*Math.PI*2;_(M,r,a,e,d),_(M+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=n;++w){let S=w/n*Math.PI*2,x=-t*Math.cos(S),E=t*Math.sin(S);h.x=d.x+(x*g.x+E*v.x),h.y=d.y+(x*g.y+E*v.y),h.z=d.z+(x*g.z+E*v.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(y/i),u.push(w/n)}}for(let y=1;y<=i;y++)for(let M=1;M<=n;M++){let w=(n+1)*(y-1)+(M-1),S=(n+1)*y+(M-1),x=(n+1)*y+M,E=(n+1)*(y-1)+M;o.push(w,S,E),o.push(S,x,E)}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2));function _(y,M,w,S,x){let E=Math.cos(y),I=Math.sin(y),R=w/M*y,U=Math.cos(R);x.x=S*(2+U)*.5*E,x.y=S*(2+U)*I*.5,x.z=S*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Xo=class s extends Ue{constructor(e=new ua(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new K,u=new C,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),g()}function m(y){u=e.getPointAt(y/t,u);let M=a.normals[y],w=a.binormals[y];for(let S=0;S<=n;S++){let x=S/n*Math.PI*2,E=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+E*w.x,l.y=I*M.y+E*w.y,l.z=I*M.z+E*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let M=1;M<=n;M++){let w=(n+1)*(y-1)+(M-1),S=(n+1)*y+(M-1),x=(n+1)*y+M,E=(n+1)*(y-1)+M;p.push(w,S,E),p.push(S,x,E)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=n;M++)c.x=y/t,c.y=M/n,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Lu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yo=class extends Ue{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start,d=h.count;for(let p=f,v=Math.min(o.count,f+d);p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),_=o.getX(p+(m+1)%3);n.fromBufferAttribute(a,g),r.fromBufferAttribute(a,_),Dm(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;n.fromBufferAttribute(a,u),r.fromBufferAttribute(a,h),Dm(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Dm(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)===!0||t.has(n)===!0?!1:(t.add(i),t.add(n),!0)}var Nm=Object.freeze({__proto__:null,BoxGeometry:Li,CapsuleGeometry:Yi,CircleGeometry:Co,ConeGeometry:_s,CylinderGeometry:oi,DodecahedronGeometry:Po,EdgesGeometry:Io,ExtrudeGeometry:Ho,IcosahedronGeometry:nr,LatheGeometry:Vo,OctahedronGeometry:da,PlaneGeometry:Zi,PolyhedronGeometry:Kn,RingGeometry:sr,ShapeGeometry:Go,SphereGeometry:Pn,TetrahedronGeometry:ko,TorusGeometry:Wo,TorusKnotGeometry:qo,TubeGeometry:Xo,WireframeGeometry:Yo}),Zo=class extends jt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new he(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function xr(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Um(n))n.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Um(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ri(s){let e={};for(let t=0;t<s.length;t++){let i=xr(s[t]);for(let n in i)e[n]=i[n]}return e}function Um(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ox(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function op(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var lp={clone:xr,merge:Ri},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(n.value);break;case"v2":this.uniforms[i].value=new K().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pa=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Ss{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jo=class extends jt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new he(16777215),this.specular=new he(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends jt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ko=class extends jt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Qo=class extends jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bs=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jo=class extends jt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Un,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends fi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function hn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ag(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function fd(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function og(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}function Hx(s,e,t,i,n=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),h=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*n;if(!(p<t||p>=i)){h.push(c.times[d]);for(let v=0;v<u;++v)f.push(c.values[d*u+v])}}h.length!==0&&(c.times=hn(h,c.times.constructor),c.values=hn(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Vx(s,e=0,t=s,i=30){i<=0&&(i=30);let n=t.tracks.length,r=e/i;for(let a=0;a<n;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=u,_=h-u;v=o.values.slice(g,_)}else if(r>=o.times[p]){let g=p*h+u,_=g+h-u;v=o.values.slice(g,_)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new Gt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let _=0;_<d;_+=4){let y=g*d+_;Gt.multiplyQuaternionsFlat(c.values,y,v,0,c.values,y)}else{let _=g*d+f,y=d-f*2;for(let M=0;M<y;++M)c.values[_+M]-=v[M]}}return s.blendMode=Oh,s}var Du=class{static convertArray(e,t){return hn(e,t)}static isTypedArray(e){return Z0(e)}static hasTangents(e){return Xr(e)}static getKeyframeOrder(e){return ag(e)}static sortedArray(e,t,i){return fd(e,t,i)}static flattenJSON(e,t,i,n){og(e,t,i,n)}static subclip(e,t,i,n,r=30){return Hx(e,t,i,n,r)}static makeClipAdditive(e,t=0,i=e,n=30){return Vx(e,t,i,n)}},Qn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends Qn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hs,endingEnd:hs}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case fs:r=e,o=2*t-i;break;case Jr:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fs:a=e,l=2*i-t;break;case Jr:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+_*a[c+w]+y*a[l+w]+M*a[h+w];return r}},ga=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},il=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends Qn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(n-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=h[g],y=h[g+1],M=e*f+p*2,w=u[M],S=u[M+1],x=kx(i,t,_,w,n);r[p]=lg(x,v,y,S,m)}return r}};function lg(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Gx(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function kx(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=lg(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Gx(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hn(t,this.TimeBufferType),this.values=hn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hn(e.times,Array),values:hn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Xr(e.settings)&&(i.settings={inTangents:hn(e.settings.inTangents,Array),outTangents:hn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ae("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Xr(this.settings)&&(Fm(this.settings.inTangents,e),Fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Xr(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Z0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Xr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Fm(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Om(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=vo;var In=class extends Di{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Zr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Di{constructor(e,t,i,n){super(e,t,i,n)}};va.prototype.ValueTypeName="color";var ar=class extends Di{constructor(e,t,i,n){super(e,t,i,n)}};ar.prototype.ValueTypeName="number";var sl=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let u=c+o;c!==u;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},or=class extends Di{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends Di{constructor(e,t,i){super(e,t,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Zr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Di{constructor(e,t,i,n){super(e,t,i,n)}};xa.prototype.ValueTypeName="vector";var Es=class{constructor(e="",t=-1,i=[],n=nc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(qx(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Di.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=ag(l);l=fd(l,1,u),c=fd(c,1,u),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ar(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=n[h];f||(n[h]=f=[]),f.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return xa;case"color":return va;case"quaternion":return or;case"bool":case"boolean":return In;case"string":return Ln}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function qx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wx(s.type);if(s.times===void 0){let i=[],n=[];og(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Xr(s.settings)&&(t.settings={inTangents:hn(s.settings.inTangents,Float32Array),outTangents:hn(s.settings.outTangents,Float32Array)}),t}var fn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Bm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Bm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Bm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var _a=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new _a,xi=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},dd=class extends Error{constructor(e,t){super(e),this.response=t}},ji=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:i,onError:n});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=Wn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:y,value:M})=>{if(y)g.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,x=u.length;S<x;S++){let E=u[S];E.onProgress&&E.onProgress(w)}g.enqueue(M),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new dd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{fn.add(`file:${e}`,c);let u=Wn[e];delete Wn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Wn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Nu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new ji(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){n?n(l):We(l),r.manager.itemError(e)}},i,n)}parse(e){let t=[];for(let i=0;i<e.length;i++){let n=Es.parse(e[i]);t.push(n)}return t}},Uu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=[],o=new er,l=new ji(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(h){l.load(e[h],function(f){let d=r.parse(f,!0);a[h]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=ot),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},i,n)}if(Array.isArray(e))for(let h=0,f=e.length;h<f;++h)u(h);else l.load(e,function(h){let f=r.parse(h,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+v]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=ot),o.format=f.format,o.needsUpdate=!0,t&&t(o)},i,n);return o}},Hr=new WeakMap,Ts=class extends xi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Hr.get(a);h===void 0&&(h=[],Hr.set(a,h)),h.push({onLoad:t,onError:n})}return a}let o=Kr("img");function l(){u(),t&&t(this);let h=Hr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Hr.delete(this),r.manager.itemEnd(e)}function c(h){u(),n&&n(h),fn.remove(`image:${e}`);let f=Hr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Fu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=new vs;r.colorSpace=$t;let a=new Ts(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,n)}for(let c=0;c<e.length;++c)l(c);return r}},Ou=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new Qt,o=new ji(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(u){n!==void 0?n(u):We(u);return}r._applyTexData(a,c),t&&t(a,c)},i,n),a}createDataTexture(e){let t=new Qt;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:mi,e.wrapT=t.wrapT!==void 0?t.wrapT:mi,e.magFilter=t.magFilter!==void 0?t.magFilter:ot,e.minFilter=t.minFilter!==void 0?t.minFilter:ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ai),t.mipmapCount===1&&(e.minFilter=ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Bu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=new Ot,a=new Ts(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},mn=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lr=class extends mn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ed=new Ve,zm=new C,Hm=new C,cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ru=new C,au=new Gt,An=new C,Ni=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,au,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,au,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ru,au,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,au,An.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},cs=new C,Vm=new K,Gm=new K,Ht=class extends Ni{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Vm,Gm),t.subVectors(Gm,Vm)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pd=class extends cr{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rl=class extends mn{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends cr{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},al=class extends mn{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jn=class extends Ni{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gd=class extends cr{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends mn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ol=class extends mn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ll=class extends mn{constructor(e,t,i=10,n=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ya=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,n=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*n),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*i),t.addScaledVector(a[4],1.092548*(i*n)),t.addScaledVector(a[5],1.092548*(n*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(i*r)),t.addScaledVector(a[8],.546274*(i*i-n*n)),t}getIrradianceAt(e,t){let i=e.x,n=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*n),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*i),t.addScaledVector(a[4],2*.429043*i*n),t.addScaledVector(a[5],2*.429043*n*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*i*r),t.addScaledVector(a[8],.429043*(i*i-n*n)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].fromArray(e,t+n*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let n=0;n<9;n++)i[n].toArray(e,t+n*3);return e}static getBasisAt(e,t){let i=e.x,n=e.y,r=e.z;t[0]=.282095,t[1]=.488603*n,t[2]=.488603*r,t[3]=.488603*i,t[4]=1.092548*i*n,t[5]=1.092548*n*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*i*r,t[8]=.546274*(i*i-n*n)}},cl=class extends mn{constructor(e=new ya,t=1){super(void 0,t),gi('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},km={},ul=class s extends xi{constructor(e){super(e),this.textures={}}load(e,t,i,n){let r=this,a=new ji(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){n?n(l):We(l),r.manager.itemError(e)}},i,n)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let i=Je({ShadowMaterial:Zo,SpriteMaterial:ea,RawShaderMaterial:pa,ShaderMaterial:je,PointsMaterial:na,MeshPhysicalMaterial:rr,MeshStandardMaterial:Ss,MeshPhongMaterial:Jo,MeshToonMaterial:$o,MeshNormalMaterial:Ko,MeshLambertMaterial:Qo,MeshDepthMaterial:bs,MeshDistanceMaterial:ma,MeshBasicMaterial:Ki,MeshMatcapMaterial:jo,LineDashedMaterial:el,LineBasicMaterial:fi,Material:jt},km)[e],n;return i===void 0?(gi(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),n=new jt):n=new i,n}static registerMaterial(e,t){km[e]=t}},Ma=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gn=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hl=class extends gs{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},fl=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new ji(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){n?n(l):We(l),r.manager.itemError(e)}},i,n)}parse(e){let t={},i={};function n(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),_=qr(m.type,g),y;return m.isInstancedInterleavedBuffer?y=new hl(_,m.stride,m.meshPerAttribute):y=new gs(_,m.stride),y.uuid=m.uuid,m.usage!==void 0&&y.setUsage(m.usage),t[p]=y,y}function r(d,p){if(i[p]!==void 0)return i[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return i[p]=g,g}let a=e.isInstancedBufferGeometry?new gn:new Ue;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=qr(o.type,o.array);a.setIndex(new Fe(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=n(e.data,p.data);v=new Jn(m,p.itemSize,p.offset,p.normalized)}else{let m=qr(p.type,p.array);p.isInstancedBufferAttribute?v=new ai(m,p.itemSize,p.normalized,p.meshPerAttribute):v=new Fe(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let _=p[m],y;if(_.isInterleavedBufferAttribute){let M=n(e.data,_.data);y=new Jn(M,_.itemSize,_.offset,_.normalized)}else{let M=qr(_.type,_.array);y=new Fe(M,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),_.usage!==void 0&&y.setUsage(_.usage),_.gpuType!==void 0&&(y.gpuType=_.gpuType),v.push(y)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let d=0,p=h.length;d!==p;++d){let v=h[d],m=v.count===null?1/0:v.count;a.addGroup(v.start,m,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Kt().fromJSON(f)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},td={},zu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=this.path===""?Ma.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ji(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(h){n!==void 0&&n(h),We("ObjectLoader: Can't parse "+e+".",h.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+e)),We("ObjectLoader: Can't load "+e);return}r.parse(c,t)},i,n)}async loadAsync(e,t){let i=this,n=this.path===""?Ma.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let r=new ji(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(o)}parse(e,t){let i=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,i),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),t!==void 0){let h=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),n=this.parseGeometries(e.geometries,i),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,n,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){td[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let i=0,n=e.length;i<n;i++){let r=new Ms().fromJSON(e[i]);t[r.uuid]=r}return t}parseSkeletons(e,t){let i={},n={};if(t.traverse(function(r){r.isBone&&(n[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Eo().fromJSON(e[r],n);i[o.uuid]=o}return i}parseGeometries(e,t){let i={};if(e!==void 0){let n=new fl;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=n.parse(l);break;default:l.type in Nm?o=Nm[l.type].fromJSON(l,t):l.type in td?o=td[l.type].fromJSON(l,t):Ae(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),i[l.uuid]=o}}return i}parseMaterials(e,t){let i={},n={};if(e!==void 0){let r=new ul;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];i[l.uuid]===void 0&&(i[l.uuid]=r.parse(l)),n[l.uuid]=i[l.uuid]}}return n}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let n=e[i],r=Es.parse(n);t[r.uuid]=r}return t}parseImages(e,t){let i=this,n={},r;function a(l){return l=i.manager.resolveURL(l),i.manager.itemStart(l),r.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:i.resourcePath+c;return a(u)}else return l.data?{data:qr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new _a(t);r=new Ts(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){let h=e[c],f=h.url;if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Qt(g.data,g.width,g.height)))}n[h.uuid]=new qi(d)}else{let d=o(h.url);n[h.uuid]=new qi(d)}}}return n}async parseImagesAsync(e){let t=this,i={},n;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await n.loadAsync(l)}else return a.data?{data:qr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){n=new Ts(this.manager),n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=await r(d);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new Qt(p.data,p.width,p.height)))}i[l.uuid]=new qi(u)}else{let u=await r(l.url);i[l.uuid]=new qi(u)}}}return i}parseTextures(e,t){function i(r,a){return typeof r=="number"?r:(Ae("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let n={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Ae('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Ae("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,u;Array.isArray(c)?(u=new vs,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new Qt:u=new Ot,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=i(o.mapping,Xx)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=i(o.wrap[0],Wm),u.wrapT=i(o.wrap[1],Wm)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=i(o.minFilter,qm)),o.magFilter!==void 0&&(u.magFilter=i(o.magFilter,qm)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),n[o.uuid]=u}return n}parseObject(e,t,i,n,r){let a;function o(f){return t[f]===void 0&&Ae("ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let m=f[p];i[m]===void 0&&Ae("ObjectLoader: Undefined material",m),d.push(i[m])}return d}return i[f]===void 0&&Ae("ObjectLoader: Undefined material",f),i[f]}}function c(f){return n[f]===void 0&&Ae("ObjectLoader: Undefined texture",f),n[f]}let u,h;switch(e.type){case"Scene":a=new hi,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new he(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new yo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new _o(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Ht(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new jn(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new ol(e.color,e.intensity);break;case"DirectionalLight":a=new ur(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new al(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ll(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new rl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new lr(e.color,e.groundColor,e.intensity);break;case"LightProbe":let f=new ya().fromArray(e.sh);a=new cl(f,e.intensity);break;case"SkinnedMesh":u=o(e.geometry),h=l(e.material),a=new bo(u,h),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),h=l(e.material),a=new Be(u,h);break;case"InstancedMesh":u=o(e.geometry),h=l(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new To(u,h,d),a.instanceMatrix=new ai(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new ai(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":u=o(e.geometry),h=l(e.material),a=new wo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,_=null;return m.boundingBox!==void 0&&(g=new si().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(_=new Kt().fromJSON(m.boundingSphere)),Mt(Je({},m),{boundingBox:g,boundingSphere:_})}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Kt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new si().fromJSON(e.boundingBox));break;case"LOD":a=new So;break;case"Line":a=new pn(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ao(o(e.geometry),l(e.material));break;case"LineSegments":a=new Ii(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new js(o(e.geometry),l(e.material));break;case"Sprite":a=new Mo(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new ni;break;case"Bone":a=new ta;break;default:a=new It}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new C().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],t,i,n,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let f=e.levels;for(let d=0;d<f.length;d++){let p=f[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let n=t[i.skeleton];n===void 0?Ae("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(n,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,n=e.getObjectByProperty("uuid",i);n!==void 0?t.target=n:t.target=new It}})}},Xx={UVMapping:yl,CubeReflectionMapping:en,CubeRefractionMapping:Nn,EquirectangularReflectionMapping:pr,EquirectangularRefractionMapping:mr},Wm={RepeatWrapping:Rn,ClampToEdgeWrapping:mi,MirroredRepeatWrapping:Yn},qm={NearestFilter:Dt,NearestMipmapNearestFilter:wa,NearestMipmapLinearFilter:Ml,LinearFilter:ot,LinearMipmapNearestFilter:Ih,LinearMipmapLinearFilter:Ai},id=new WeakMap,Hu=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{id.has(a)===!0?(n&&n(id.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),id.set(l,c),fn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ou,Sa=class{static getContext(){return ou===void 0&&(ou=new(window.AudioContext||window.webkitAudioContext)),ou}static setContext(e){ou=e}},Vu=class extends xi{constructor(e){super(e)}load(e,t,i,n){let r=this,a=new ji(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),u=Sa.getContext(),h=e+"#decode";r.manager.itemStart(h),u.decodeAudioData(c,function(f){t(f),r.manager.itemEnd(h)}).catch(function(f){o(f),r.manager.itemEnd(h)})}catch(c){o(c)}},i,n);function o(l){n?n(l):We(l),r.manager.itemError(e)}}},Xm=new Ve,Ym=new Ve,zs=new Ve,Gu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ht,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ht,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,zs.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,a=t.near*Math.tan(qs*t.fov*.5)/t.zoom,o,l;Ym.elements[12]=-n,Xm.elements[12]=n,o=-a*t.aspect+r,l=a*t.aspect+r,zs.elements[0]=2*t.near/(l-o),zs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(zs),o=-a*t.aspect-r,l=a*t.aspect-r,zs.elements[0]=2*t.near/(l-o),zs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(zs)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Ym),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Xm),this.cameraR.matrixWorldNeedsUpdate=!0}},Vr=-90,Gr=1,hr=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ht(Vr,Gr,e,t);n.layers=this.layers,this.add(n);let r=new Ht(Vr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Vr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Vr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Vr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Vr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yx(){this._document.hidden===!1&&this.reset()}var Hs=new C,nd=new Gt,Zx=new C,Vs=new C,Gs=new C,ku=class extends It{constructor(){super(),this.type="AudioListener",this.context=Sa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new pl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Hs,nd,Zx),Vs.set(0,0,-1).applyQuaternion(nd),Gs.set(0,1,0).applyQuaternion(nd),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Hs.x,i),t.positionY.linearRampToValueAtTime(Hs.y,i),t.positionZ.linearRampToValueAtTime(Hs.z,i),t.forwardX.linearRampToValueAtTime(Vs.x,i),t.forwardY.linearRampToValueAtTime(Vs.y,i),t.forwardZ.linearRampToValueAtTime(Vs.z,i),t.upX.linearRampToValueAtTime(Gs.x,i),t.upY.linearRampToValueAtTime(Gs.y,i),t.upZ.linearRampToValueAtTime(Gs.z,i)}else t.setPosition(Hs.x,Hs.y,Hs.z),t.setOrientation(Vs.x,Vs.y,Vs.z,Gs.x,Gs.y,Gs.z)}},ml=class extends It{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ae("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ae("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ae("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ae("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},ks=new C,Zm=new Gt,Jx=new C,Ws=new C,Wu=class extends ml{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ks,Zm,Jx),Ws.set(0,0,1).applyQuaternion(Zm);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ks.x,i),t.positionY.linearRampToValueAtTime(ks.y,i),t.positionZ.linearRampToValueAtTime(ks.z,i),t.orientationX.linearRampToValueAtTime(Ws.x,i),t.orientationY.linearRampToValueAtTime(Ws.y,i),t.orientationZ.linearRampToValueAtTime(Ws.z,i)}else t.setPosition(ks.x,ks.y,ks.z),t.setOrientation(Ws.x,Ws.y,Ws.z)}},qu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},gl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,r,a;switch(t){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,n=this.valueSize,r=e*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,n=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let r=i,a=n;r!==a;++r)t[r]=t[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){Gt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,r){let a=this._workIndex*r;Gt.multiplyQuaternionsFlat(e,a,e,t,e,i),Gt.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*n}}},up="\\[\\]\\.:\\/",$x=new RegExp("["+up+"]","g"),hp="[^"+up+"]",Kx="[^"+up.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",hp),jx=/(WCOD+)?/.source.replace("WCOD",Kx),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),i_=new RegExp("^"+Qx+jx+e_+t_+"$"),n_=["material","materials","bones","map"],lu=["__proto__","constructor","prototype"],vd=class{constructor(e,t,i){let n=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($x,"")}static parseTrackName(e){let t=i_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);n_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(lu.includes(i)||lu.includes(t.objectIndex)||lu.includes(n)||lu.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=vd;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=tn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,n=arguments.length;i!==n;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,n=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let f=arguments[u],d=f.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(f);for(let v=0,m=a;v!==m;++v)r[v].push(new Ct(f,i[v],n[v]))}else if(p<c){o=e[p];let v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[d]=v,e[v]=f;for(let g=0,_=a;g!==_;++g){let y=r[g],M=y[v],w=y[p];y[p]=M,w===void 0&&(w=new Ct(f,i[g],n[g])),y[v]=w}}else e[p]!==o&&We("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=t[c];if(u!==void 0&&u>=r){let h=r++,f=e[h];t[f.uuid]=u,e[u]=f,t[c]=h,e[h]=l;for(let d=0,p=n;d!==p;++d){let v=i[d],m=v[h],g=v[u];v[u]=m,v[h]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,n=i.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<r){let f=--r,d=e[f],p=--a,v=e[p];h!==f&&(t[d.uuid]=h),e[h]=d,f!==p&&(t[v.uuid]=f),e[f]=v,e.pop();for(let m=0,g=n;m!==g;++m){let _=i[m],y=_[f],M=_[p];_[h]=y,_[f]=M,_.pop()}}else{let f=--a,d=e[f];h!==f&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,v=n;p!==v;++p){let m=i[p];m[h]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let i=this._bindingsIndicesByPath,n=i[e],r=this._bindings;if(n!==void 0)return r[n];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,h=new Array(c);n=r.length,i[e]=n,a.push(e),o.push(t),r.push(h);for(let f=u,d=l.length;f!==d;++f){let p=l[f];h[f]=new Ct(p,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let n=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=n[o];t[c]=i,a[i]=l,a.pop(),r[i]=r[o],r.pop(),n[i]=n[o],n.pop()}}},vl=class{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:hs,endingEnd:hs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Gd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let n=this._clip.duration,r=e._clip.duration,a=r/n,o=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Oh:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case nc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(n,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,n=this.time+e,r=this._loopCount,a=i===kd;if(e===0)return r===-1?n:a&&(r&1)===1?t-n:n;if(i===Vd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return t-n}return n}_setEndings(e,t,i){let n=this._interpolantSettings,r=n.endingStart,a=n.endingEnd;if(i?(n.endingStart=fs,n.endingEnd=fs):(e?n.endingStart=this.zeroSlopeAtStart?fs:hs:n.endingStart=Jr,t?n.endingEnd=this.zeroSlopeAtEnd?fs:hs:n.endingEnd=Jr),n.endingStart!==r||n.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},s_=new Float32Array(1),Yu=class extends zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,n=e._clip.tracks,r=n.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==r;++h){let f=n[h],d=f.name,p=u.get(d);if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;p=new gl(Ct.create(i,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,i)}let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let n=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;h.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n.get(t);a===void 0&&(a=new Map,n.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a.get(n),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(n)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ga(new Float32Array(2),new Float32Array(2),1,s_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,r=t[n];e.__cacheIndex=n,t[n]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let n=t||this._root,r=n.uuid,a=typeof e=="string"?Es.findByName(n,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=nc),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new vl(this,a,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let i=t||this._root,n=i.uuid,r=typeof e=="string"?Es.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(n)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,n=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,n=this._actionsByClip,r=n.get(i);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}n.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let n=this._bindingsByRootAndName,r=n.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Zu=class extends jr{constructor(e=1,t=1,i=1,n={}){super(e,t,n),this.isRenderTarget3D=!0,this.depth=i;for(let r=0;r<this.textures.length;r++){let a=new Zn(null,e,t,i);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(n)}},Ju=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},r_=0,$u=class extends zi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.usage=sc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,n=t.length;i<n;i++){let r=t[i];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Ku=class{constructor(e,t,i,n,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=n,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Jm=new Ve,Qu=class{constructor(e,t,i=0,n=1/0){this.ray=new $n(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jm),this}intersectObject(e,t=!0,i=[]){return xd(e,this,i,t),i.sort($m),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)xd(e[n],this,i,t);return i.sort($m),i}};function $m(s,e){return s.distance-e.distance}function xd(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)xd(r[a],e,t,!0)}}var ju=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ae("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},eh=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},th=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},gp=class gp{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};gp.prototype.isMatrix2=!0;var ih=gp,Km=new K,xl=class{constructor(e=new K(1/0,1/0),t=new K(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Km.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Km).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qm=new C,cu=new C,kr=new C,Wr=new C,sd=new C,a_=new C,o_=new C,nh=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Qm.subVectors(e,this.start),cu.subVectors(this.end,this.start);let i=cu.dot(cu);if(i===0)return 0;let r=cu.dot(Qm)/i;return t&&(r=st(r,0,1)),r}closestPointToPoint(e,t,i){let n=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(e,t=a_,i=o_){let n=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,u=e.end;kr.subVectors(c,o),Wr.subVectors(u,l),sd.subVectors(o,l);let h=kr.dot(kr),f=Wr.dot(Wr),d=Wr.dot(sd);if(h<=n&&f<=n)return t.copy(o),i.copy(l),t.distanceToSquared(i);if(h<=n)r=0,a=d/f,a=st(a,0,1);else{let p=kr.dot(sd);if(f<=n)a=0,r=st(-p/h,0,1);else{let v=kr.dot(Wr),m=h*f-v*v;m!==0?r=st((v*d-p*f)/m,0,1):r=0,a=(v*r+d)/f,a<0?(a=0,r=st(-p/h,0,1)):a>1&&(a=1,r=st((v-p)/h,0,1))}}return t.copy(o).addScaledVector(kr,r),i.copy(l).addScaledVector(Wr,a),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},jm=new C,sh=class extends It{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new Ue,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;n.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}i.setAttribute("position",new Pe(n,3));let r=new fi({fog:!1,toneMapped:!1});this.cone=new Ii(i,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),jm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(jm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},us=new C,uu=new Ve,rd=new Ve,rh=class extends Ii{constructor(e){let t=cg(e),i=new Ue,n=[],r=[];for(let c=0;c<t.length;c++){let u=t[c];u.parent&&u.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new Pe(n,3)),i.setAttribute("color",new Pe(r,3));let a=new fi({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new he(255),l=new he(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,n=i.getAttribute("position");rd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(uu.multiplyMatrices(rd,o.matrixWorld),us.setFromMatrixPosition(uu),n.setXYZ(a,us.x,us.y,us.z),uu.multiplyMatrices(rd,o.parent.matrixWorld),us.setFromMatrixPosition(uu),n.setXYZ(a+1,us.x,us.y,us.z),a+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute("color");for(let r=0;r<n.count;r+=2)n.setXYZ(r,e.r,e.g,e.b),n.setXYZ(r+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function cg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...cg(s.children[t]));return e}var ah=class extends Be{constructor(e,t,i){let n=new Pn(t,4,2),r=new Ki({wireframe:!0,fog:!1,toneMapped:!1});super(n,r),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},l_=new C,e0=new he,t0=new he,oh=class extends It{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let n=new da(t);n.rotateY(Math.PI*.5),this.material=new Ki({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=n.getAttribute("position"),a=new Float32Array(r.count*3);n.setAttribute("color",new Fe(a,3)),this.add(new Be(n,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");e0.copy(this.light.color),t0.copy(this.light.groundColor);for(let i=0,n=t.count;i<n;i++){let r=i<n/2?e0:t0;t.setXYZ(i,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(l_.setFromMatrixPosition(this.light.matrixWorld).negate())}},lh=class extends Ii{constructor(e=10,t=10,i=4473924,n=8947848){i=new he(i),n=new he(n);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=t;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=f===r?i:n;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let u=new Ue;u.setAttribute("position",new Pe(l,3)),u.setAttribute("color",new Pe(c,3));let h=new fi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ch=class extends Ii{constructor(e=10,t=16,i=8,n=64,r=4473924,a=8947848){r=new he(r),a=new he(a);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let f=h/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;o.push(0,0,0),o.push(d,0,p);let v=h&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let h=0;h<i;h++){let f=h&1?r:a,d=e-e/i*h;for(let p=0;p<n;p++){let v=p/n*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),v=(p+1)/n*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new Ue;c.setAttribute("position",new Pe(o,3)),c.setAttribute("color",new Pe(l,3));let u=new fi({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},i0=new C,hu=new C,n0=new C,uh=class extends It{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let n=new Ue;n.setAttribute("position",new Pe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new fi({fog:!1,toneMapped:!1});this.lightPlane=new pn(n,r),this.add(this.lightPlane),n=new Ue,n.setAttribute("position",new Pe([0,0,0,0,0,1],3)),this.targetLine=new pn(n,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),i0.setFromMatrixPosition(this.light.matrixWorld),hu.setFromMatrixPosition(this.light.target.matrixWorld),n0.subVectors(hu,i0),this.lightPlane.lookAt(hu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(hu),this.targetLine.scale.z=n0.length()}},fu=new C,kt=new Ni,hh=class extends Ii{constructor(e){let t=new Ue,i=new fi({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){n.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(n.length/3-1)}t.setAttribute("position",new Pe(n,3)),t.setAttribute("color",new Pe(r,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new he(16755200),u=new he(16711680),h=new he(43775),f=new he(16777215),d=new he(3355443);this.setColors(c,u,h,f,d)}setColors(e,t,i,n,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,i.r,i.g,i.b),o.setXYZ(33,i.r,i.g,i.b),o.setXYZ(34,i.r,i.g,i.b),o.setXYZ(35,i.r,i.g,i.b),o.setXYZ(36,i.r,i.g,i.b),o.setXYZ(37,i.r,i.g,i.b),o.setXYZ(38,n.r,n.g,n.b),o.setXYZ(39,n.r,n.g,n.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,n=1,r,a;if(kt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Bi)r=-1,a=1;else if(this.camera.coordinateSystem===ds)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Yt("c",t,e,kt,0,0,r),Yt("t",t,e,kt,0,0,a),Yt("n1",t,e,kt,-i,-n,r),Yt("n2",t,e,kt,i,-n,r),Yt("n3",t,e,kt,-i,n,r),Yt("n4",t,e,kt,i,n,r),Yt("f1",t,e,kt,-i,-n,a),Yt("f2",t,e,kt,i,-n,a),Yt("f3",t,e,kt,-i,n,a),Yt("f4",t,e,kt,i,n,a),Yt("u1",t,e,kt,i*.7,n*1.1,r),Yt("u2",t,e,kt,-i*.7,n*1.1,r),Yt("u3",t,e,kt,0,n*2,r),Yt("cf1",t,e,kt,-i,0,a),Yt("cf2",t,e,kt,i,0,a),Yt("cf3",t,e,kt,0,-n,a),Yt("cf4",t,e,kt,0,n,a),Yt("cn1",t,e,kt,-i,0,r),Yt("cn2",t,e,kt,i,0,r),Yt("cn3",t,e,kt,0,-n,r),Yt("cn4",t,e,kt,0,n,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Yt(s,e,t,i,n,r,a){fu.set(n,r,a).unproject(i);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],fu.x,fu.y,fu.z)}}var du=new si,fh=class extends Ii{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(24),r=new Ue;r.setIndex(new Fe(i,1)),r.setAttribute("position",new Fe(n,3)),super(r,new fi({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&du.setFromObject(this.object),du.isEmpty())return;let e=du.min,t=du.max,i=this.geometry.attributes.position,n=i.array;n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=e.x,n[4]=t.y,n[5]=t.z,n[6]=e.x,n[7]=e.y,n[8]=t.z,n[9]=t.x,n[10]=e.y,n[11]=t.z,n[12]=t.x,n[13]=t.y,n[14]=e.z,n[15]=e.x,n[16]=t.y,n[17]=e.z,n[18]=e.x,n[19]=e.y,n[20]=e.z,n[21]=t.x,n[22]=e.y,n[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},dh=class extends Ii{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ue;r.setIndex(new Fe(i,1)),r.setAttribute("position",new Pe(n,3)),super(r,new fi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ph=class extends pn{constructor(e,t=1,i=16776960){let n=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ue;a.setAttribute("position",new Pe(r,3)),a.computeBoundingSphere(),super(a,new fi({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ue;l.setAttribute("position",new Pe(o,3)),l.computeBoundingSphere(),this.add(new Be(l,new Ki({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},s0=new C,pu,ad,mh=class extends It{constructor(e=new C(0,0,1),t=new C(0,0,0),i=1,n=16776960,r=i*.2,a=r*.2){super(),this.type="ArrowHelper",pu===void 0&&(pu=new Ue,pu.setAttribute("position",new Pe([0,0,0,0,1,0],3)),ad=new _s(.5,1,5,1),ad.translate(0,-.5,0)),this.position.copy(t),this.line=new pn(pu,new fi({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Be(ad,new Ki({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{s0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(s0,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},gh=class extends Ii{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],n=new Ue;n.setAttribute("position",new Pe(t,3)),n.setAttribute("color",new Pe(i,3));let r=new fi({vertexColors:!0,toneMapped:!1});super(n,r),this.type="AxesHelper"}setColors(e,t,i){let n=new he,r=this.geometry.attributes.color.array;return n.set(e),n.toArray(r,0),n.toArray(r,3),n.set(t),n.toArray(r,6),n.toArray(r,9),n.set(i),n.toArray(r,12),n.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},vh=class{constructor(){this.type="ShapePath",this.color=new he,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ys,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,n){return this.currentPath.quadraticCurveTo(e,t,i,n),this}bezierCurveTo(e,t,i,n,r,a){return this.currentPath.bezierCurveTo(e,t,i,n,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,h=c.length;for(let f=0,d=h-1;f<h;d=f++){let p=c[f],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new K);if(e(u,l))return u;let h=u.y,f=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>h!=m.y>h){let g=v.x+(h-v.y)*(m.x-v.x)/(m.y-v.y);f.push(g)}}return f.length>1&&(f.sort((p,v)=>p-v),u.x=(f[0]+f[1])/2),u}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(Ae('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let n=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=$i.area(c);if(u===0)continue;let h=new xl;for(let f=0;f<c.length;f++)h.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:h,interiorPoint:t(c,h),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let h=l-1;h>=0;h--){let f=r[h];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,u=f.winding,c.winding+=u;break}}n(c.winding)===n(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ms;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new ys;u.curves=l.subPath.curves,c.holes.push(u)}return a}},xh=class extends zi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},qn=c_();function c_(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function u_(s){Math.abs(s)>65504&&Ae("DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),qn.floatView[0]=s;let e=qn.uint32View[0],t=e>>23&511;return qn.baseTable[t]+((e&8388607)>>qn.shiftTable[t])}function h_(s){let e=s>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[e]+(s&1023)]+qn.exponentTable[e],qn.floatView[0]}var ws=class{static toHalfFloat(e){return u_(e)}static fromHalfFloat(e){return h_(e)}};function f_(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function d_(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function p_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Wh(s,e,t,i){let n=m_(i);switch(t){case Fh:return s*e;case vr:return s*e/n.components*n.byteLength;case Ra:return s*e/n.components*n.byteLength;case _n:return s*e*2/n.components*n.byteLength;case Tl:return s*e*2/n.components*n.byteLength;case Aa:return s*e*3/n.components*n.byteLength;case vi:return s*e*4/n.components*n.byteLength;case wl:return s*e*4/n.components*n.byteLength;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(s,8)*Math.max(e,8)/2;case Il:case Ll:case Nl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Da:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Ql:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Na:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m_(s){switch(s){case yi:case Lh:return{byteLength:1,components:1};case gr:case Dh:case qt:return{byteLength:2,components:1};case bl:case El:return{byteLength:2,components:4};case Ui:case Sl:case ri:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var _h=class{static contain(e,t){return f_(e,t)}static cover(e,t){return d_(e,t)}static fill(e){return p_(e)}static getByteLength(e,t,i,n){return Wh(e,t,i,n)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ig(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function g_(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,h);else{f.sort(n);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var v_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x_=`#ifdef USE_ALPHAHASH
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
#endif`,__=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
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
#endif`,E_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T_=`#ifdef USE_BATCHING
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
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H_=`#define PI 3.141592653589793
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
} // validated`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ly=`#ifdef USE_ANISOTROPY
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,py=`uniform sampler2D dfgLUT;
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
}`,my=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,by=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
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
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,i1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,a1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform float backgroundBlurriness;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,b1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,N1=`#define MATCAP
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
}`,U1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,O1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,z1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,V1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,k1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,Y1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:v_,alphahash_pars_fragment:x_,alphamap_fragment:__,alphamap_pars_fragment:y_,alphatest_fragment:M_,alphatest_pars_fragment:S_,aomap_fragment:b_,aomap_pars_fragment:E_,batching_pars_vertex:T_,batching_vertex:w_,begin_vertex:A_,beginnormal_vertex:R_,bsdfs:C_,iridescence_fragment:P_,bumpmap_pars_fragment:I_,clipping_planes_fragment:L_,clipping_planes_pars_fragment:D_,clipping_planes_pars_vertex:N_,clipping_planes_vertex:U_,color_fragment:F_,color_pars_fragment:O_,color_pars_vertex:B_,color_vertex:z_,common:H_,defaultnormal_vertex:V_,displacementmap_pars_vertex:G_,displacementmap_vertex:k_,emissivemap_fragment:W_,emissivemap_pars_fragment:q_,colorspace_fragment:X_,colorspace_pars_fragment:Y_,envmap_fragment:Z_,envmap_common_pars_fragment:J_,envmap_pars_fragment:$_,envmap_pars_vertex:K_,envmap_physical_pars_fragment:ly,envmap_vertex:Q_,fog_vertex:j_,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:iy,gradientmap_pars_fragment:ny,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:ay,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:uy,lights_phong_fragment:hy,lights_phong_pars_fragment:fy,lights_physical_fragment:dy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:vy,lightprobes_pars_fragment:xy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:My,logdepthbuf_vertex:Sy,map_fragment:by,map_pars_fragment:Ey,map_particle_fragment:Ty,map_particle_pars_fragment:wy,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:Ry,morphinstance_vertex:Cy,morphcolor_vertex:Py,morphnormal_vertex:Iy,morphtarget_pars_vertex:Ly,morphtarget_vertex:Dy,normal_fragment_begin:Ny,normal_fragment_maps:Uy,normal_pars_fragment:Fy,normal_pars_vertex:Oy,normal_vertex:By,normalmap_pars_fragment:zy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Vy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:ky,opaque_fragment:Wy,packing:qy,premultiplied_alpha_fragment:Xy,project_vertex:Yy,dithering_fragment:Zy,dithering_pars_fragment:Jy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:jy,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:i1,skinning_pars_vertex:n1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:a1,specularmap_pars_fragment:o1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:u1,transmission_pars_fragment:h1,uv_pars_fragment:f1,uv_pars_vertex:d1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:v1,backgroundCube_vert:x1,backgroundCube_frag:_1,cube_vert:y1,cube_frag:M1,depth_vert:S1,depth_frag:b1,distance_vert:E1,distance_frag:T1,equirect_vert:w1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:P1,meshbasic_frag:I1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:N1,meshmatcap_frag:U1,meshnormal_vert:F1,meshnormal_frag:O1,meshphong_vert:B1,meshphong_frag:z1,meshphysical_vert:H1,meshphysical_frag:V1,meshtoon_vert:G1,meshtoon_frag:k1,points_vert:W1,points_frag:q1,shadow_vert:X1,shadow_frag:Y1,sprite_vert:Z1,sprite_frag:J1},Fa=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new vs(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Li(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:Rs});r.uniforms.tEquirect.value=t;let a=new Be(n,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=ot),new hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Be(new Li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===en||e.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zh(s,e,t){return new Fa(s,{minFilter:Ai,generateMipmaps:e,type:qt,colorSpace:Xi,depthBuffer:t})}function Oa(s,e,t){return new je({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:di,blending:Rs,depthTest:!1,depthWrite:!1})}function ug(s){return Oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hg(s){return Oa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $1=256,fg=256,K1=512,_p=class{constructor(e){this._cubeMapGenerator=new Yh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(rc(6/r),16),$1),o=Math.min(2*a,fg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zh(a,!1,!1),i.texture.minFilter=ot);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===en||e.mapping===Nn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rc(n),fg),K1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q1(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},yn={basic:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Ri([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Ri([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Ri([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new he(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Ri([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Ri([Ie.points,Ie.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Ri([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Ri([Ie.common,Ie.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Ri([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Ri([Ie.sprite,Ie.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Ri([Ie.common,Ie.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Ri([Ie.lights,Ie.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};yn.physical={uniforms:Ri([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var qh={r:0,b:0,g:0},j1=new Ve,Lg=new lt;Lg.set(-1,0,0,0,1,0,0,0,1);function eM(s,e,t,i,n,r){let a=new he(0),o=n===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===en||x===Nn||x===pr||x===mr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let E=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new _p(s)),x.renderTarget=p.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Be(new Li(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:xr(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lg),c.material.toneMapped=_t.getTransfer(x.colorSpace)!==Rt,(u!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new Zi(2,2),new je({name:"BackgroundMaterial",uniforms:xr(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=_t.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB(qh,op(s)),t.buffers.color.setClear(qh.r,qh.g,qh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:_,dispose:M}}function tM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(U,O,N,H,q){let Z=!1,X=h(U,H,N,O);r!==X&&(r=X,c(r.object)),Z=d(U,H,N,q),Z&&p(U,H,N,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(U,O,N,H),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function h(U,O,N,H){let q=H.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let X=U.isInstancedMesh===!0?U.id:0,Q=Z[X];Q===void 0&&(Q={},Z[X]=Q);let Y=Q[N.id];Y===void 0&&(Y={},Q[N.id]=Y);let te=Y[q];return te===void 0&&(te=f(l()),Y[q]=te),te}function f(U){let O=[],N=[],H=[];for(let q=0;q<t;q++)O[q]=0,N[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:H,object:U,attributes:{},index:null}}function d(U,O,N,H){let q=r.attributes,Z=O.attributes,X=0,Q=N.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ce=q[Y],be=Z[Y];if(be===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function p(U,O,N,H){let q={},Z=O.attributes,X=0,Q=N.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ce=Z[Y];ce===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),q[Y]=be,X++}r.attributes=q,r.attributesNum=X,r.index=H}function v(){let U=r.newAttributes;for(let O=0,N=U.length;O<N;O++)U[O]=0}function m(U){g(U,0)}function g(U,O){let N=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;N[U]=1,H[U]===0&&(s.enableVertexAttribArray(U),H[U]=1),q[U]!==O&&(s.vertexAttribDivisor(U,O),q[U]=O)}function _(){let U=r.newAttributes,O=r.enabledAttributes;for(let N=0,H=O.length;N<H;N++)O[N]!==U[N]&&(s.disableVertexAttribArray(N),O[N]=0)}function y(U,O,N,H,q,Z,X){X===!0?s.vertexAttribIPointer(U,O,N,q,Z):s.vertexAttribPointer(U,O,N,H,q,Z)}function M(U,O,N,H){v();let q=H.attributes,Z=N.getAttributes(),X=O.defaultAttributeValues;for(let Q in Z){let Y=Z[Q];if(Y.location>=0){let te=q[Q];if(te===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let ce=te.normalized,be=te.itemSize,G=e.get(te);if(G===void 0)continue;let A=G.buffer,re=G.type,Re=G.bytesPerElement,Ge=re===s.INT||re===s.UNSIGNED_INT||te.gpuType===Sl;if(te.isInterleavedBufferAttribute){let le=te.data,qe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,bt=te.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Xe=0;Xe<Y.locationSize;Xe++)g(Y.location+Xe,le.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Xe=0;Xe<Y.locationSize;Xe++)m(Y.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,A);for(let Xe=0;Xe<Y.locationSize;Xe++)y(Y.location+Xe,be/Y.locationSize,re,ce,qe*Re,(bt+be/Y.locationSize*Xe)*Re,Ge)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)g(Y.location+le,te.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<Y.locationSize;le++)m(Y.location+le);s.bindBuffer(s.ARRAY_BUFFER,A);for(let le=0;le<Y.locationSize;le++)y(Y.location+le,be/Y.locationSize,re,ce,be*Re,be/Y.locationSize*le*Re,Ge)}}else if(X!==void 0){let ce=X[Q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(Y.location,ce);break;case 3:s.vertexAttrib3fv(Y.location,ce);break;case 4:s.vertexAttrib4fv(Y.location,ce);break;default:s.vertexAttrib1fv(Y.location,ce)}}}}_()}function w(){I();for(let U in i){let O=i[U];for(let N in O){let H=O[N];for(let q in H){let Z=H[q];for(let X in Z)u(Z[X].object),delete Z[X];delete H[q]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let N in O){let H=O[N];for(let q in H){let Z=H[q];for(let X in Z)u(Z[X].object),delete Z[X];delete H[q]}}delete i[U.id]}function x(U){for(let O in i){let N=i[O];for(let H in N){let q=N[H];if(q[U.id]===void 0)continue;let Z=q[U.id];for(let X in Z)u(Z[X].object),delete Z[X];delete q[U.id]}}}function E(U){for(let O in i){let N=i[O],H=U.isInstancedMesh===!0?U.id:0,q=N[H];if(q!==void 0){for(let Z in q){let X=q[Z];for(let Q in X)u(X[Q].object),delete X[Q];delete q[Z]}delete N[H],Object.keys(N).length===0&&delete i[O]}}}function I(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function iM(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nM(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==vi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==yi&&x!==ri&&!E&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:S}}function sM(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Oi,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!n||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,y=_*4,M=g.clippingState||null;l.value=M,M=u(p,f,y,d);for(let w=0;w!==y;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var dg=256,rM=3,aM=20,Dg=256,Ng=16,oM=3,lM=new C,cM=new he,_r=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=lM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cM));let m=new hr(i,n,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dg,rc(e))}_fromTexture(e,t){e.mapping===en||e.mapping===Nn?this._setSize(e.image.length===0?dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zh(e,!1,!1),i=Math.log2(e)-rM;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uM(),this._integrationMaterial=hM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ng);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-oM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Dg*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fM());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function uM(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dg}u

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
	`)}function hM(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ng}},`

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
	`)}function fM(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aM}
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
	`)}function dM(s){let e=new WeakMap,t=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===pr||d===mr)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Fa(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===pr||d===mr,v=d===en||d===Nn;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new _r(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new _r(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===pr?f.mapping=en:d===mr&&(f.mapping=Nn),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function pM(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&gi("WebGLRenderer: "+i+" extension not supported."),n}}}function mM(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,y=m.count>=65535?Qs:Ks,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,I=0;E<_;E+=3){let R=x[E+0],U=x[E+1],O=x[E+2];w[I++]=R,w[I++]=U,w[I++]=U,w[I++]=O,w[I++]=O,w[I++]=R}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let I=x+0,R=x+1,U=x+2;w[E++]=I,w[E++]=R,w[E++]=R,w[E++]=U,w[E++]=U,w[E++]=I}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function gM(s,e,t){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function xM(s,e,t){let i=new WeakMap,n=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*w*4*h),x=new Zs(S,M,w,h);x.type=ri,x.needsUpdate=!0;let E=y*4;for(let R=0;R<h;R++){let U=m[R],O=g[R],N=_[R],H=M*w*4*R;for(let q=0;q<U.count;q++){let Z=q*E;d===!0&&(n.fromBufferAttribute(U,q),S[H+Z+0]=n.x,S[H+Z+1]=n.y,S[H+Z+2]=n.z,S[H+Z+3]=0),p===!0&&(n.fromBufferAttribute(O,q),S[H+Z+4]=n.x,S[H+Z+5]=n.y,S[H+Z+6]=n.z,S[H+Z+7]=0),v===!0&&(n.fromBufferAttribute(N,q),S[H+Z+8]=n.x,S[H+Z+9]=n.y,S[H+Z+10]=n.z,S[H+Z+11]=N.itemSize===4?n.w:1)}}f={count:h,texture:x,size:new K(M,w)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function _M(s,e,t,i,n){let r=new WeakMap;function a(c){let u=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var yM={[Th]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};function MM(s,e,t,i,n,r){let a=new Pt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ue;u.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let h=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(u,h),d=new jn(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,y=[],M=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<y.length;E++){let I=y[E];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,E=a.height;y.length>0&&o===null&&(o=new Pt(x,E,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Pt(x,E,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&y.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Qi(x,E),r===!0&&(c.format=xn,c.type=Cs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<y.length;R++){let U=y[R];U.setSize&&U.setSize(x,E),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===vn&&y.length===0)return!1;if(_=x,x!==null){let E=x.width,I=x.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=vn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),E=(x-w)/1e3;w=x;let I=a,R=o;for(let U=0;U<y.length;U++){let O=y[U];O.enabled!==!1&&(O.render(S,R,I,E),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},_t.getTransfer(p)===Rt&&(h.defines.SRGB_TRANSFER="");let U=yM[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ug=new Ot,Fg=new Qi(1,1),Og=new ra(1),Bg=new Zs,zg=new Zn,Hg=new vs,pg=[],mg=[],gg=new Float32Array(16),vg=new Float32Array(9),xg=new Float32Array(4);function Ba(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=pg[n];if(r===void 0&&(r=new Float32Array(n),pg[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function li(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ci(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Jh(s,e){let t=mg[e];t===void 0&&(t=new Int32Array(e),mg[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function SM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function bM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;s.uniform2fv(this.addr,e),ci(t,e)}}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(li(t,e))return;s.uniform3fv(this.addr,e),ci(t,e)}}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;s.uniform4fv(this.addr,e),ci(t,e)}}function wM(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;xg.set(i),s.uniformMatrix2fv(this.addr,!1,xg),ci(t,i)}}function AM(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;vg.set(i),s.uniformMatrix3fv(this.addr,!1,vg),ci(t,i)}}function RM(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(li(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ci(t,e)}else{if(li(t,i))return;gg.set(i),s.uniformMatrix4fv(this.addr,!1,gg),ci(t,i)}}function CM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function PM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;s.uniform2iv(this.addr,e),ci(t,e)}}function IM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;s.uniform3iv(this.addr,e),ci(t,e)}}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;s.uniform4iv(this.addr,e),ci(t,e)}}function DM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function NM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(li(t,e))return;s.uniform2uiv(this.addr,e),ci(t,e)}}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(li(t,e))return;s.uniform3uiv(this.addr,e),ci(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(li(t,e))return;s.uniform4uiv(this.addr,e),ci(t,e)}}function $h(s){return s.version===0&&(s.compareFunction=Vh,s.needsUpdate=!0),s}function OM(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=$h(Fg):r=Ug,t.setTexture2D(e||r,n)}function BM(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||zg,n)}function zM(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=$h(Og):r=Hg,t.setTextureCube(e||r,n)}function HM(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Bg,n)}function VM(s){switch(s){case 5126:return SM;case 35664:return bM;case 35665:return EM;case 35666:return TM;case 35674:return wM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return IM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}function GM(s,e){s.uniform1fv(this.addr,e)}function kM(s,e){let t=Ba(e,this.size,2);s.uniform2fv(this.addr,t)}function WM(s,e){let t=Ba(e,this.size,3);s.uniform3fv(this.addr,t)}function qM(s,e){let t=Ba(e,this.size,4);s.uniform4fv(this.addr,t)}function XM(s,e){let t=Ba(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function YM(s,e){let t=Ba(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZM(s,e){let t=Ba(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function JM(s,e){s.uniform1iv(this.addr,e)}function $M(s,e){s.uniform2iv(this.addr,e)}function KM(s,e){s.uniform3iv(this.addr,e)}function QM(s,e){s.uniform4iv(this.addr,e)}function jM(s,e){s.uniform1uiv(this.addr,e)}function eS(s,e){s.uniform2uiv(this.addr,e)}function tS(s,e){s.uniform3uiv(this.addr,e)}function iS(s,e){s.uniform4uiv(this.addr,e)}function nS(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=$h(Fg):a=Ug;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function sS(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||zg,r[a])}function rS(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=$h(Og):a=Hg;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function aS(s,e,t){let i=this.cache,n=e.length,r=Jh(t,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Bg,r[a])}function oS(s){switch(s){case 5126:return GM;case 35664:return kM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return YM;case 35676:return ZM;case 5124:case 35670:return JM;case 35667:case 35671:return $M;case 35668:case 35672:return KM;case 35669:case 35673:return QM;case 5125:return jM;case 36294:return eS;case 36295:return tS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return aS}}var yp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=VM(t.type)}},Mp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oS(t.type)}},Sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},vp=/(\w+)(\])?(\[|\.)?/g;function _g(s,e){s.seq.push(e),s.map[e.id]=e}function lS(s,e,t){let i=s.name,n=i.length;for(vp.lastIndex=0;;){let r=vp.exec(i),a=vp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){_g(t,c===void 0?new yp(o,s,e):new Mp(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Sp(o),_g(t,h)),t=h}}}var Ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lS(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function yg(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var cS=37297,uS=0;function hS(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Mg=new lt;function fS(s){_t._getMatrix(Mg,_t.workingColorSpace,s);let e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Sg(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hS(s.getShaderSource(e),o)}else return r}function dS(s,e){let t=fS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pS={[Th]:"Linear",[wh]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Ta]:"Custom"};function mS(s,e){let t=pS[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xh=new C;function gS(){_t.getLuminanceCoefficients(Xh);let s=Xh.x.toFixed(4),e=Xh.y.toFixed(4),t=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function xS(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _S(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function oc(s){return s!==""}function bg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yS=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(s){return s.replace(yS,MS)}function MS(s,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bp(t)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tg(s){return s.replace(SS,bS)}function bS(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function wg(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ES={[As]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function TS(s){return ES[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wS={[Nn]:"ENVMAP_MODE_REFRACTION"};function AS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":wS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RS={[Ea]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function CS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":RS[s.combine]||"ENVMAP_BLENDING_NONE"}function PS(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=TS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=AS(t),h=CS(t),f=vS(t),d=xS(r),p=n.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oc).join(`
`),m.length>0&&(m+=`
`)):(v=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),m=[wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?pt.tonemapping_pars_fragment:"",t.toneMapping!==vn?mS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,dS("linearToOutputTexel",t.outputColorSpace),gS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),a=bp(a),a=bg(a,t),a=Eg(a,t),o=bp(o),o=bg(o,t),o=Eg(o,t),a=Tg(a),o=Tg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,y=g+m+o,M=yg(n,n.VERTEX_SHADER,_),w=yg(n,n.FRAGMENT_SHADER,y);n.attachShader(p,M),n.attachShader(p,w),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(M)||"",N=n.getShaderInfoLog(w)||"",H=U.trim(),q=O.trim(),Z=N.trim(),X=!0,Q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,w);else{let Y=Sg(n,M,"vertex"),te=Sg(n,w,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Y+`
`+te)}else H!==""?Ae("WebGLProgram: Program Info Log:",H):(q===""||Z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:X,programLog:H,vertexShader:{log:q,prefix:v},fragmentShader:{log:Z,prefix:m}})}n.deleteShader(M),n.deleteShader(w),x=new Ua(n,p),E=_S(n,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,cS)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var IS=0,Ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tp(e),t.set(e,i)),i}},Tp=class{constructor(e){this.id=IS++,this.code=e,this.usedTimes=0}};function LS(s){return s===_n||s===Da||s===Na}function DS(s,e,t,i,n,r){let a=new Js,o=new Ep,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,I,R,U,O){let N=R.fog,H=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||q,Z),Q=f[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=te!==void 0?te.length:0,be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let G,A,re,Re;if(Q){let Ee=yn[Q];G=Ee.vertexShader,A=Ee.fragmentShader}else{G=x.vertexShader,A=x.fragmentShader;let Ee=o.getVertexShaderStage(x),mt=o.getFragmentShaderStage(x);o.update(x,Ee,mt),re=Ee.id,Re=mt.id}let Ge=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,Xe=!!x.map,ct=!!x.matcap,et=!!X,ne=et&&X.isPMREMTexture===!0,xe=!!x.aoMap,fe=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,rt=!!x.displacementMap,Ye=!!x.emissiveMap,at=!!x.metalnessMap,xt=!!x.roughnessMap,ze=x.anisotropy>0,F=x.clearcoat>0,Et=x.diffuseRoughness>0,ft=x.dispersion>0,Tt=x.retroreflectivity>0,ue=x.iridescence>0,Ut=x.sheen>0,$e=x.transmission>0,tt=ze&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,se=Et&&!!x.diffuseRoughnessMap,ie=ue&&!!x.iridescenceMap,de=ue&&!!x.iridescenceThicknessMap,ge=Ut&&!!x.sheenColorMap,$=Ut&&!!x.sheenRoughnessMap,j=!!x.specularMap,ye=!!x.specularColorMap,Oe=!!x.specularIntensityMap,D=$e&&!!x.transmissionMap,J=$e&&!!x.thicknessMap,oe=!!x.gradientMap,pe=!!x.alphaMap,me=x.alphaTest>0,Ce=!!x.alphaHash,Qe=!!x.extensions,ae=vn;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ae=s.toneMapping);let ut=ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ke={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:G,fragmentShader:A,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,outputColorSpace:Ge===null?s.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:ct,envMap:et,envMapMode:et&&X.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Le,normalMap:Me,displacementMap:rt,emissiveMap:Ye,normalMapObjectSpace:Me&&x.normalMapType===Zd,normalMapTangentSpace:Me&&x.normalMapType===Un,packedNormalMap:Me&&x.normalMapType===Un&&LS(x.normalMap.format),metalnessMap:at,roughnessMap:xt,anisotropy:ze,anisotropyMap:tt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Et,diffuseRoughnessMap:se,dispersion:ft,retroreflection:Tt,iridescence:ue,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Ut,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:j,specularColorMap:ye,specularIntensityMap:Oe,transmission:$e,transmissionMap:D,thicknessMap:J,gradientMap:oe,opaque:x.transparent===!1&&x.blending===dr&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:me,alphaHash:Ce,combine:x.combine,mapUv:Xe&&d(x.map.channel),aoMapUv:xe&&d(x.aoMap.channel),lightMapUv:fe&&d(x.lightMap.channel),bumpMapUv:Le&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:rt&&d(x.displacementMap.channel),emissiveMapUv:Ye&&d(x.emissiveMap.channel),metalnessMapUv:at&&d(x.metalnessMap.channel),roughnessMapUv:xt&&d(x.roughnessMap.channel),anisotropyMapUv:tt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ye&&d(x.specularColorMap.channel),specularIntensityMapUv:Oe&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:pe&&d(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Me||ze),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Xe||pe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===di,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=f[x.type],I;if(E){let R=yn[E];I=lp.clone(R.uniforms)}else I=x.uniforms;return I}function y(x,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new PS(s,E,x,n),c.push(I),u.set(E,I)),I}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function NS(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function US(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ag(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rg(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=s[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let y=o(f,d,p,v,m,g);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):t.push(y)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||US),i.length>1&&i.sort(d||Ag),n.length>1&&n.sort(d||Ag)}function h(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:h,sort:u}}function FS(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new Rg,s.set(i,[a])):n>=r.length?(a=new Rg,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function OS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new he};break;case"SpotLight":t={position:new C,direction:new C,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function BS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var zS=0;function HS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VS(s){let e=new OS,t=BS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,r=new Ve,a=new Ve;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,y=0,M=0,w=0,S=0,x=0,E=0,I=0;c.sort(HS);for(let U=0,O=c.length;U<O;U++){let N=c[U],H=N.color,q=N.intensity,Z=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_n?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*q,h+=H.g*q,f+=H.b*q;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,te=t.get(N);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=X;let ce=Y.getViewportCount();for(let be=0;be<ce;be++)i.sunShadowMatrix[v+be]=Y.getMatrix(be),i.sunShadowCascade[v+be]=Y._cascadeData[be];v+=ce,p++}i.sun[d]=Q,d++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,te=t.get(N);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=Q,m++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(H).multiplyScalar(q),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[_]=Q;let Y=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,Y.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[_]=Y.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=X,x++}_++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(H).multiplyScalar(q),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=Q,y++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let Y=N.shadow,te=t.get(N);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(q),Q.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[M]=Q,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=E,i.version=zS++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Cg(s){let e=new VS(s),t=[],i=[],n=[];function r(h){u.camera=h,t.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),n.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GS(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Cg(s),e.set(n,[o])):r>=a.length?(o=new Cg(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var kS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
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
}`,qS=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],XS=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Pg=new Ve,ac=new C,xp=new C;function YS(s,e,t){let i=new Cn,n=new K,r=new K,a=new dt,o=new bs,l=new ma,c={},u=t.maxTextureSize,h={[es]:di,[di]:es,[Nt]:Nt},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:kS,fragmentShader:WS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Be(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Sd&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Rs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=S.length;H<q;H++){let Z=S[H],X=Z.shadow;if(X===void 0){Ae("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);let Q=X.getFrameExtents();n.multiply(Q),r.copy(X.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/Q.x),n.x=r.x*Q.x,X.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/Q.y),n.y=r.y*Q.y,X.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===fr){if(Z.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Pt(n.x,n.y,{format:_n,type:qt,minFilter:ot,magFilter:ot,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Qi(n.x,n.y,ri),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=dn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else Z.isPointLight?(X.map=new Fa(n.x),X.map.depthTexture=new ra(n.x,Ui)):(X.map=new Pt(n.x,n.y),X.map.depthTexture=new Qi(n.x,n.y,Ui)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=dn,this.type===As?(X.map.depthTexture.compareFunction=Y?Hh:zh,X.map.depthTexture.minFilter=ot,X.map.depthTexture.magFilter=ot):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);let te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,E);let ce=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let be=0;be<te;be++){let G=X.getCamera(be);if(Z.isPointLight){let A=X.camera,re=X.matrix,Re=Z.distance||A.far;Re!==A.far&&(A.far=Re,A.updateProjectionMatrix()),ac.setFromMatrixPosition(Z.matrixWorld),A.position.copy(ac),xp.copy(A.position),xp.add(qS[be]),A.up.copy(XS[be]),A.lookAt(xp),A.updateMatrixWorld(),re.makeTranslation(-ac.x,-ac.y,-ac.z),Pg.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Pg,A.coordinateSystem,A.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,be),s.clear();else{be===0&&(s.setRenderTarget(X.map),s.clear());let A=X.getViewport(be);a.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),O.viewport(a)}i=X.getFrustum(be),M(x,E,G,Z,ce,this.type)}X.isPointLightShadow!==!0&&this.type===fr&&_(X,E),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,U)};function _(S,x){let E=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pt(n.x,n.y,{format:_n,type:qt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,E,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,E,d,v,null)}function y(S,x,E,I){let R=null,U=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,N=x.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let q=H[N];q===void 0&&(q=R.clone(),H[N]=q,x.addEventListener("dispose",w)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,I===fr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=E}return R}function M(S,x,E,I,R,U){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===fr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let H=e.update(S),q=S.material;if(Array.isArray(q)){let Z=H.groups;for(let X=0,Q=Z.length;X<Q;X++){let Y=Z[X],te=q[Y.materialIndex];if(te&&te.visible){let ce=y(S,te,I,U);S.onBeforeShadow(s,S,x,E,H,ce,Y),s.renderBufferDirect(E,null,H,ce,S,Y),S.onAfterShadow(s,S,x,E,H,ce,Y)}}}else if(q.visible){let Z=y(S,q,I,U);S.onBeforeShadow(s,S,x,E,H,Z,null),s.renderBufferDirect(E,null,H,Z,S,null),S.onAfterShadow(s,S,x,E,H,Z,null)}}let N=S.children;for(let H=0,q=N.length;H<q;H++)M(N[H],x,E,I,R,U)}function w(S){S.target.removeEventListener("dispose",w);for(let E in c){let I=c[E],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function ZS(s,e){function t(){let D=!1,J=new dt,oe=null,pe=new dt(0,0,0,0);return{setMask:function(me){oe!==me&&!D&&(s.colorMask(me,me,me,me),oe=me)},setLocked:function(me){D=me},setClear:function(me,Ce,Qe,ae,ut){ut===!0&&(me*=ae,Ce*=ae,Qe*=ae),J.set(me,Ce,Qe,ae),pe.equals(J)===!1&&(s.clearColor(me,Ce,Qe,ae),pe.copy(J))},reset:function(){D=!1,oe=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,oe=null,pe=null,me=null;return{setReversed:function(Ce){if(J!==Ce){let Qe=e.get("EXT_clip_control");Ce?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),J=Ce;let ae=me;me=null,this.setClear(ae)}},getReversed:function(){return J},setTest:function(Ce){Ce?le(s.DEPTH_TEST):qe(s.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!D&&(s.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(J&&(Ce=j0[Ce]),pe!==Ce){switch(Ce){case co:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case ho:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Ce}},setLocked:function(Ce){D=Ce},setClear:function(Ce){me!==Ce&&(me=Ce,J&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){D=!1,oe=null,pe=null,me=null,J=!1}}}function n(){let D=!1,J=null,oe=null,pe=null,me=null,Ce=null,Qe=null,ae=null,ut=null;return{setTest:function(ke){D||(ke?le(s.STENCIL_TEST):qe(s.STENCIL_TEST))},setMask:function(ke){J!==ke&&!D&&(s.stencilMask(ke),J=ke)},setFunc:function(ke,Ee,mt){(oe!==ke||pe!==Ee||me!==mt)&&(s.stencilFunc(ke,Ee,mt),oe=ke,pe=Ee,me=mt)},setOp:function(ke,Ee,mt){(Ce!==ke||Qe!==Ee||ae!==mt)&&(s.stencilOp(ke,Ee,mt),Ce=ke,Qe=Ee,ae=mt)},setLocked:function(ke){D=ke},setClear:function(ke){ut!==ke&&(s.clearStencil(ke),ut=ke)},reset:function(){D=!1,J=null,oe=null,pe=null,me=null,Ce=null,Qe=null,ae=null,ut=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,w=null,S=null,x=null,E=new he(0,0,0),I=0,R=!1,U=null,O=null,N=null,H=null,q=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=Q>=2);let te=null,ce={},be=s.getParameter(s.SCISSOR_BOX),G=s.getParameter(s.VIEWPORT),A=new dt().fromArray(be),re=new dt().fromArray(G);function Re(D,J,oe,pe){let me=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(D,Ce),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<oe;Qe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(J+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return Ce}let Ge={};Ge[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),Ge[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ge[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(Xs),Me(!1),rt(Mh),le(s.CULL_FACE),fe(Rs);function le(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function qe(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function bt(D,J){return D===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===J&&f[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),f[s.DRAW_FRAMEBUFFER]=J,f[s.READ_FRAMEBUFFER]=J,!0):f[D]===J?!1:(s.bindFramebuffer(D,J),f[D]=J,!0)}function Xe(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),f[D]||null}function ct(D,J){let oe=p,pe=!1;if(D){oe=d.get(J),oe===void 0&&(oe=[],d.set(J,oe));let me=D.textures;if(oe.length!==me.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Qe=me.length;Ce<Qe;Ce++)oe[Ce]=s.COLOR_ATTACHMENT0+Ce;oe.length=me.length,pe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,pe=!0);pe&&s.drawBuffers(oe)}function et(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let ne={[Dn]:s.FUNC_ADD,[bd]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};ne[Td]=s.MIN,ne[wd]=s.MAX;let xe={[Ad]:s.ZERO,[Wt]:s.ONE,[Rd]:s.SRC_COLOR,[Eh]:s.SRC_ALPHA,[Dd]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Cd]:s.DST_ALPHA,[_l]:s.ONE_MINUS_SRC_COLOR,[ts]:s.ONE_MINUS_SRC_ALPHA,[Ld]:s.ONE_MINUS_DST_COLOR,[Pd]:s.ONE_MINUS_DST_ALPHA,[Nd]:s.CONSTANT_COLOR,[Ud]:s.ONE_MINUS_CONSTANT_COLOR,[Fd]:s.CONSTANT_ALPHA,[Od]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(D,J,oe,pe,me,Ce,Qe,ae,ut,ke){if(D===Rs){m===!0&&(qe(s.BLEND),m=!1);return}if(m===!1&&(le(s.BLEND),m=!0),D!==_i){if(D!==g||ke!==R){if((_!==Dn||w!==Dn)&&(s.blendEquation(s.FUNC_ADD),_=Dn,w=Dn),ke)switch(D){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFunc(s.ONE,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",D);break}else switch(D){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",D);break}y=null,M=null,S=null,x=null,E.set(0,0,0),I=0,g=D,R=ke}return}me=me||J,Ce=Ce||oe,Qe=Qe||pe,(J!==_||me!==w)&&(s.blendEquationSeparate(ne[J],ne[me]),_=J,w=me),(oe!==y||pe!==M||Ce!==S||Qe!==x)&&(s.blendFuncSeparate(xe[oe],xe[pe],xe[Ce],xe[Qe]),y=oe,M=pe,S=Ce,x=Qe),(ae.equals(E)===!1||ut!==I)&&(s.blendColor(ae.r,ae.g,ae.b,ut),E.copy(ae),I=ut),g=D,R=!1}function Le(D,J){D.side===Nt?qe(s.CULL_FACE):le(s.CULL_FACE);let oe=D.side===di;J&&(oe=!oe),Me(oe),D.blending===dr&&D.transparent===!1?fe(Rs):fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(D){U!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),U=D)}function rt(D){D!==yd?(le(s.CULL_FACE),D!==O&&(D===Mh?s.cullFace(s.BACK):D===Md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qe(s.CULL_FACE),O=D}function Ye(D){D!==N&&(X&&s.lineWidth(D),N=D)}function at(D,J,oe){D?(le(s.POLYGON_OFFSET_FILL),(H!==J||q!==oe)&&(H=J,q=oe,a.getReversed()&&(J=-J,oe=-oe),s.polygonOffset(J,oe))):qe(s.POLYGON_OFFSET_FILL)}function xt(D){D?le(s.SCISSOR_TEST):qe(s.SCISSOR_TEST)}function ze(D){D===void 0&&(D=s.TEXTURE0+Z-1),te!==D&&(s.activeTexture(D),te=D)}function F(D,J,oe){oe===void 0&&(te===null?oe=s.TEXTURE0+Z-1:oe=te);let pe=ce[oe];pe===void 0&&(pe={type:void 0,texture:void 0},ce[oe]=pe),(pe.type!==D||pe.texture!==J)&&(te!==oe&&(s.activeTexture(oe),te=oe),s.bindTexture(D,J||Ge[D]),pe.type=D,pe.texture=J)}function Et(){let D=ce[te];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Tt(){try{s.compressedTexImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function ue(){try{s.texSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Ut(){try{s.texSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function $e(){try{s.compressedTexSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function tt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){We("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){We("WebGLState:",D)}}function k(){try{s.texImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function se(){try{s.texImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function ie(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function de(D,J){h[D]!==J&&(s.pixelStorei(D,J),h[D]=J)}function ge(D){A.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),A.copy(D))}function $(D){re.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function j(D,J){let oe=c.get(J);oe===void 0&&(oe=new WeakMap,c.set(J,oe));let pe=oe.get(D);pe===void 0&&(pe=s.getUniformBlockIndex(J,D.name),s.uniformBlockBinding(J,pe,pe),oe.set(D,pe))}function ye(D,J,oe){let me=c.get(J).get(D);l[me]!==oe&&(s.bindBufferBase(s.UNIFORM_BUFFER,me,oe),l[me]=oe)}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,ce={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,M=null,w=null,S=null,x=null,E=new he(0,0,0),I=0,R=!1,U=null,O=null,N=null,H=null,q=null,A.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:qe,bindFramebuffer:bt,getBoundFramebuffer:Xe,drawBuffers:ct,useProgram:et,setBlending:fe,setMaterial:Le,setFlipSided:Me,setCullFace:rt,setLineWidth:Ye,setPolygonOffset:at,setScissorTest:xt,activeTexture:ze,bindTexture:F,unbindTexture:Et,compressedTexImage2D:ft,compressedTexImage3D:Tt,texImage2D:k,texImage3D:se,pixelStorei:de,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:ye,texStorage2D:P,texStorage3D:T,texSubImage2D:ue,texSubImage3D:Ut,compressedTexSubImage2D:$e,compressedTexSubImage3D:tt,scissor:ge,viewport:$,reset:Oe}}function JS(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function g(P,T){return m?new OffscreenCanvas(P,T):Kr("canvas")}function _(P,T,k){let se=1,ie=tt(P);if((ie.width>k||ie.height>k)&&(se=k/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let de=Math.floor(se*ie.width),ge=Math.floor(se*ie.height);f===void 0&&(f=g(de,ge));let $=T?g(de,ge):f;return $.width=de,$.height=ge,$.getContext("2d").drawImage(P,0,0,de,ge),Ae("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ge+")."),$}else return"data"in P&&Ae("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function y(P){return P.type===ri&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,k,se,ie,de=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),k===s.SHORT&&ge&&($=ge.R16_SNORM_EXT)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),T===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),k===s.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),T===s.RGB&&(k===s.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),k===s.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),T===s.RGBA){let j=de?$r:_t.getTransfer(ie);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=j===Rt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),k===s.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(P,T){let k;return P?T===null||T===Ui||T===Cs?k=s.DEPTH24_STENCIL8:T===ri?k=s.DEPTH32F_STENCIL8:T===gr&&(k=s.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===Cs?k=s.DEPTH_COMPONENT24:T===ri?k=s.DEPTH_COMPONENT32F:T===gr&&(k=s.DEPTH_COMPONENT16),k}function E(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dt&&P.minFilter!==ot?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),v.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function U(P){N(P.target)}function O(P){H(P.target)}function N(P){P.removeEventListener("dispose",U),R(P),Z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function H(P){P.removeEventListener("dispose",O),R(P),Q(P)}function q(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):N(T))}p.clear(),h.clear()}function Z(P){let T=i.get(P);if(T.__webglInit===void 0)return;let k=P.source,se=d.get(k);if(se){let ie=se[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(P),Object.keys(se).length===0&&d.delete(k)}i.remove(P)}function X(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let k=P.source,se=d.get(k);delete se[T.__cacheKey],a.memory.textures--}function Q(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&N(k),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let de=0;de<T.__webglFramebuffer[ie].length;de++)s.deleteFramebuffer(T.__webglFramebuffer[ie][de]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=P.textures;for(let ie=0,de=se.length;ie<de;ie++){let ge=i.get(se[ie]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(se[ie])}i.remove(P)}let Y=0;function te(){Y=0}function ce(){return Y}function be(P){Y=P}function G(){let P=Y;return P>=n.maxTextures&&Ae("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,P}function A(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function re(P,T){let k=i.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let se=P.image;if(se===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function Re(P,T){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){fe(k,P,T);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function Ge(P,T){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){fe(k,P,T);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function le(P,T){let k=i.get(P);if(P.version>0&&k.__version!==P.version){Le(k,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}let qe={[Rn]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[Yn]:s.MIRRORED_REPEAT},bt={[Dt]:s.NEAREST,[wa]:s.NEAREST_MIPMAP_NEAREST,[Ml]:s.NEAREST_MIPMAP_LINEAR,[ot]:s.LINEAR,[Ih]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},Xe={[$d]:s.NEVER,[Vh]:s.ALWAYS,[Kd]:s.LESS,[zh]:s.LEQUAL,[Qd]:s.EQUAL,[Hh]:s.GEQUAL,[jd]:s.GREATER,[ep]:s.NOTEQUAL};function ct(P,T){let k=T.magFilter,se=T.minFilter;if(T.type===ri&&T.format!==dn&&T.format!==xn&&e.has("OES_texture_float_linear")===!1&&((k!==Dt||se!==Dt&&se!==wa)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Dt,se=se!==Dt&&se!==ot&&T.mipmaps.length>0?wa:Dt),s.texParameteri(P,s.TEXTURE_WRAP_S,qe[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,qe[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,qe[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,bt[k]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,bt[se]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==Ml&&T.minFilter!==Ai||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function et(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U),I(T));let se=T.source,ie=d.get(se);ie===void 0&&(ie={},d.set(se,ie));let de=A(T);if(de!==P.__cacheKey){ie[de]===void 0&&(ie[de]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ie[de].usedTimes++;let ge=ie[P.__cacheKey];ge!==void 0&&(ie[P.__cacheKey].usedTimes--,ge.usedTimes===0&&X(T)),P.__cacheKey=de,P.__webglTexture=ie[de].texture}return k}function ne(P,T,k){return Math.floor(Math.floor(P/k)/T)}function xe(P,T,k,se){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,k,se,T.data);else{de.sort((Oe,D)=>Oe.start-D.start);let ge=0;for(let Oe=1;Oe<de.length;Oe++){let D=de[ge],J=de[Oe],oe=D.start+D.count,pe=ne(J.start,T.width,4),me=ne(D.start,T.width,4);J.start<=oe+1&&pe===me&&ne(J.start+J.count-1,T.width,4)===pe?D.count=Math.max(D.count,J.start+J.count-D.start):(++ge,de[ge]=J)}de.length=ge+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),ye=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,D=de.length;Oe<D;Oe++){let J=de[Oe],oe=Math.floor(J.start/4),pe=Math.ceil(J.count/4),me=oe%T.width,Ce=Math.floor(oe/T.width),Qe=pe,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,me,Ce,Qe,ae,k,se,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function fe(P,T,k){let se=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=s.TEXTURE_3D);let ie=et(P,T),de=T.source;t.bindTexture(se,P.__webglTexture,s.TEXTURE0+k);let ge=i.get(de);if(de.version!==ge.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let ae=_t.getPrimaries(_t.workingColorSpace),ut=T.colorSpace===Fn?null:_t.getPrimaries(T.colorSpace),ke=T.colorSpace===Fn||ae===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let j=_(T.image,!1,n.maxTextureSize);j=$e(T,j);let ye=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),D=S(T.internalFormat,ye,Oe,T.normalized,T.colorSpace,T.isVideoTexture);ct(se,T);let J,oe=T.mipmaps,pe=T.isVideoTexture!==!0,me=ge.__version===void 0||ie===!0,Ce=de.dataReady,Qe=E(T,j);if(T.isDepthTexture)D=x(T.format===xn,T.type),me&&(pe?t.texStorage2D(s.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,ye,Oe,null));else if(T.isDataTexture)if(oe.length>0){pe&&me&&t.texStorage2D(s.TEXTURE_2D,Qe,D,oe[0].width,oe[0].height);for(let ae=0,ut=oe.length;ae<ut;ae++)J=oe[ae],pe?Ce&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,ye,Oe,J.data):t.texImage2D(s.TEXTURE_2D,ae,D,J.width,J.height,0,ye,Oe,J.data);T.generateMipmaps=!1}else pe?(me&&t.texStorage2D(s.TEXTURE_2D,Qe,D,j.width,j.height),Ce&&xe(T,j,ye,Oe)):t.texImage2D(s.TEXTURE_2D,0,D,j.width,j.height,0,ye,Oe,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,D,oe[0].width,oe[0].height,j.depth);for(let ae=0,ut=oe.length;ae<ut;ae++)if(J=oe[ae],T.format!==vi)if(ye!==null)if(pe){if(Ce)if(T.layerUpdates.size>0){let ke=Wh(J.width,J.height,T.format,T.type);for(let Ee of T.layerUpdates){let mt=J.data.subarray(Ee*ke/J.data.BYTES_PER_ELEMENT,(Ee+1)*ke/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Ee,J.width,J.height,1,ye,mt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,j.depth,ye,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,D,J.width,J.height,j.depth,0,J.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,j.depth,ye,Oe,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,D,J.width,J.height,j.depth,0,ye,Oe,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&me&&t.texStorage2D(s.TEXTURE_2D,Qe,D,oe[0].width,oe[0].height);for(let ae=0,ut=oe.length;ae<ut;ae++)J=oe[ae],T.format!==vi?ye!==null?pe?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,ye,J.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,D,J.width,J.height,0,J.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,J.width,J.height,ye,Oe,J.data):t.texImage2D(s.TEXTURE_2D,ae,D,J.width,J.height,0,ye,Oe,J.data)}else if(T.isDataArrayTexture)if(pe){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,D,j.width,j.height,j.depth),Ce)if(T.layerUpdates.size>0){let ae=Wh(j.width,j.height,T.format,T.type);for(let ut of T.layerUpdates){let ke=j.data.subarray(ut*ae/j.data.BYTES_PER_ELEMENT,(ut+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,j.width,j.height,1,ye,Oe,ke)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ye,Oe,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ye,Oe,j.data);else if(T.isData3DTexture)pe?(me&&t.texStorage3D(s.TEXTURE_3D,Qe,D,j.width,j.height,j.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ye,Oe,j.data)):t.texImage3D(s.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ye,Oe,j.data);else if(T.isFramebufferTexture){if(me)if(pe)t.texStorage2D(s.TEXTURE_2D,Qe,D,j.width,j.height);else{let ae=j.width,ut=j.height;for(let ke=0;ke<Qe;ke++)t.texImage2D(s.TEXTURE_2D,ke,D,ae,ut,0,ye,Oe,null),ae>>=1,ut>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ae=s.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ae){ae.appendChild(j),h.add(T),ae.onpaint=mt=>{let zt=mt.changedElements;for(let ti of h)zt.includes(ti.image)&&(ti.needsUpdate=!0)},ae.requestPaint();return}let ut;try{ut=ae.getElementImageDefaultSize(j)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;ae.requestPaint();return}let ke=Math.ceil(ut.width),Ee=Math.ceil(ut.height);if(ke===0||Ee===0)return;(me||P.__width!==ke||P.__height!==Ee)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ke,Ee,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=ke,P.__height=Ee),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:ke,height:Ee}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(oe.length>0){if(pe&&me){let ae=tt(oe[0]);t.texStorage2D(s.TEXTURE_2D,Qe,D,ae.width,ae.height)}for(let ae=0,ut=oe.length;ae<ut;ae++)J=oe[ae],pe?Ce&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,ye,Oe,J):t.texImage2D(s.TEXTURE_2D,ae,D,ye,Oe,J);T.generateMipmaps=!1}else if(pe){if(me){let ae=tt(j);t.texStorage2D(s.TEXTURE_2D,Qe,D,ae.width,ae.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Oe,j)}else t.texImage2D(s.TEXTURE_2D,0,D,ye,Oe,j);y(T)&&T.mipmapsAutoUpdate===!0&&M(se),ge.__version=de.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Le(P,T,k){if(T.image.length!==6)return;let se=et(P,T),ie=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);let de=i.get(ie);if(ie.version!==de.__version||se===!0){t.activeTexture(s.TEXTURE0+k);let ge=_t.getPrimaries(_t.workingColorSpace),$=T.colorSpace===Fn?null:_t.getPrimaries(T.colorSpace),j=T.colorSpace===Fn||ge===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!ye&&!Oe?D[Ee]=_(T.image[Ee],!0,n.maxCubemapSize):D[Ee]=Oe?T.image[Ee].image:T.image[Ee],D[Ee]=$e(T,D[Ee]);let J=D[0],oe=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),me=S(T.internalFormat,oe,pe,T.normalized,T.colorSpace),Ce=T.isVideoTexture!==!0,Qe=de.__version===void 0||se===!0,ae=ie.dataReady,ut=E(T,J);ct(s.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(me=x(T.format===xn,T.type),Qe)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,J.width,J.height,0,oe,pe,null)}else if(ye){Ce&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,me,J.width,J.height);for(let Ee=0;Ee<6;Ee++){ke=D[Ee].mipmaps;for(let mt=0;mt<ke.length;mt++){let zt=ke[mt];T.format!==vi?oe!==null?Ce?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,0,0,zt.width,zt.height,oe,zt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,me,zt.width,zt.height,0,zt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,0,0,zt.width,zt.height,oe,pe,zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt,me,zt.width,zt.height,0,oe,pe,zt.data)}}}else{if(ke=T.mipmaps,Ce&&Qe){ke.length>0&&ut++;let Ee=tt(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Oe){Ce?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,oe,pe,D[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,D[Ee].width,D[Ee].height,0,oe,pe,D[Ee].data);for(let mt=0;mt<ke.length;mt++){let ti=ke[mt].image[Ee].image;Ce?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,0,0,ti.width,ti.height,oe,pe,ti.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,me,ti.width,ti.height,0,oe,pe,ti.data)}}else{Ce?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,oe,pe,D[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,oe,pe,D[Ee]);for(let mt=0;mt<ke.length;mt++){let zt=ke[mt];Ce?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,0,0,oe,pe,zt.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,mt+1,me,oe,pe,zt.image[Ee])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),de.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Me(P,T,k,se,ie,de){let ge=r.convert(k.format,k.colorSpace),$=r.convert(k.type),j=S(k.internalFormat,ge,$,k.normalized,k.colorSpace),ye=i.get(T),Oe=i.get(k);if(Oe.__renderTarget=T,!ye.__hasExternalTextures){let D=Math.max(1,T.width>>de),J=Math.max(1,T.height>>de);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,j,D,J,T.depth,0,ge,$,null):t.texImage2D(ie,de,j,D,J,0,ge,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,ie,Oe.__webglTexture,0,Tt(T)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,ie,Oe.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let se=T.depthTexture,ie=se&&se.isDepthTexture?se.type:null,de=x(T.stencilBuffer,ie),ge=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(T),de,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(T),de,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,de,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,P)}else{let se=T.textures;for(let ie=0;ie<se.length;ie++){let de=se[ie],ge=r.convert(de.format,de.colorSpace),$=r.convert(de.type),j=S(de.internalFormat,ge,$,de.normalized,de.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(T),j,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(T),j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(P,T,k){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let de=se?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),se?le(T.depthTexture,0):re(T.depthTexture,0);let ge=ie.__webglTexture,$=Tt(T),j=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ye=T.depthTexture.format===xn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===dn)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,j,ge,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ye,j,ge,0);else if(T.depthTexture.format===xn)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,j,ge,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ye,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let T=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=se}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Ye(T.__webglFramebuffer[se],P,se);else P.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],P,0):Ye(T.__webglFramebuffer,P,0);else if(k){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=s.createRenderbuffer(),rt(T.__webglDepthbuffer[se],P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),rt(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(P,T,k){let se=i.get(P);T!==void 0&&Me(se.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&at(P)}function ze(P){let T=P.texture,k=i.get(P),se=i.get(T);P.addEventListener("dispose",O),I(P);let ie=P.textures,de=P.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=T.version,a.memory.textures++),de){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let j=0;j<T.mipmaps.length;j++)k.__webglFramebuffer[$][j]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ge)for(let $=0,j=ie.length;$<j;$++){let ye=i.get(ie[$]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ue(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let j=ie[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ye=r.convert(j.format,j.colorSpace),Oe=r.convert(j.type),D=S(j.internalFormat,ye,Oe,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=Tt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),ct(s.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Me(k.__webglFramebuffer[$][j],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Me(k.__webglFramebuffer[$],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,j=ie.length;$<j;$++){let ye=ie[$],Oe=i.get(ye),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,Oe.__webglTexture),ct(D,ye),Me(k.__webglFramebuffer,P,ye,s.COLOR_ATTACHMENT0+$,D,0),y(ye)&&M(D)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),ct($,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Me(k.__webglFramebuffer[j],P,T,s.COLOR_ATTACHMENT0,$,j);else Me(k.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,$,0);y(T)?M($):T.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function F(P){let T=P.textures;for(let k=0,se=T.length;k<se;k++){let ie=T[k];if(y(ie)&&ie.mipmapsAutoUpdate===!0){let de=w(P),ge=i.get(ie).__webglTexture;t.bindTexture(de,ge),M(de),t.unbindTexture()}}}let Et=[];function ft(P){if(P.samples>0){if(ue(P)===!1){let T=P.textures,k=P.width,se=P.height,ie=s.COLOR_BUFFER_BIT,de=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=i.get(P),$=T.length>1;if($)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Oe=i.get(T[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Oe,0)}s.blitFramebuffer(0,0,k,se,0,0,k,se,ie,s.NEAREST),l===!0&&(Et.length=0,Et.push(s.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Et.push(de),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Oe=i.get(T[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,Oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Tt(P){return Math.min(n.maxSamples,P.samples)}function ue(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function $e(P,T){let k=P.colorSpace,se=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Xi&&k!==Fn&&(_t.getTransfer(k)===Rt?(se!==vi||ie!==yi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",k)),T}function tt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=te,this.getTextureUnits=ce,this.setTextureUnits=be,this.setTexture2D=re,this.setTexture2DArray=Re,this.setTexture3D=Ge,this.setTextureCube=le,this.rebindTextures=xt,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ue,this.dispose=q}function Vg(s,e){function t(i,n=Fn){let r,a=_t.getTransfer(n);if(i===yi)return s.UNSIGNED_BYTE;if(i===bl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===El)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return s.BYTE;if(i===Dh)return s.SHORT;if(i===gr)return s.UNSIGNED_SHORT;if(i===Sl)return s.INT;if(i===Ui)return s.UNSIGNED_INT;if(i===ri)return s.FLOAT;if(i===qt)return s.HALF_FLOAT;if(i===Fh)return s.ALPHA;if(i===Aa)return s.RGB;if(i===vi)return s.RGBA;if(i===dn)return s.DEPTH_COMPONENT;if(i===xn)return s.DEPTH_STENCIL;if(i===vr)return s.RED;if(i===Ra)return s.RED_INTEGER;if(i===_n)return s.RG;if(i===Tl)return s.RG_INTEGER;if(i===wl)return s.RGBA_INTEGER;if(i===Ca||i===Pa||i===Ia||i===La)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Da||i===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===Ll)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nl)return r.COMPRESSED_R11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Da)return r.COMPRESSED_RG11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===kl||i===Wl||i===ql||i===Xl||i===Yl||i===Zl||i===Jl||i===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===Ql||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===tc||i===Na||i===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var $S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KS=`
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

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new je({vertexShader:$S,fragmentShader:KS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends zi{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new wp,g={},_=t.getContextAttributes(),y=null,M=null,w=[],S=[],x=new K,E=null,I=null,R=new Ht;R.viewport=new dt;let U=new Ht;U.viewport=new dt;let O=[R,U],N=new dl,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let re=w[A];return re===void 0&&(re=new $s,w[A]=re),re.getTargetRaySpace()},this.getControllerGrip=function(A){let re=w[A];return re===void 0&&(re=new $s,w[A]=re),re.getGripSpace()},this.getHand=function(A){let re=w[A];return re===void 0&&(re=new $s,w[A]=re),re.getHandSpace()};function Z(A){let re=S.indexOf(A.inputSource);if(re===-1)return;let Re=w[re];Re!==void 0&&(Re.update(A.inputSource,A.frame,c||a),Re.dispatchEvent({type:A.type,data:A.inputSource}))}function X(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",Q);for(let A=0;A<w.length;A++){let re=S[A];re!==null&&(S[A]=null,w[A].disconnect(re))}H=null,q=null,m.reset();for(let A in g)delete g[A];if(e.setRenderTarget(y),d=null,f=null,h=null,n=null,M=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),I!==null){let A=I.camera;A.fov=I.fov,A.zoom=I.zoom,A.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,i.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,i.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(A){if(n=A,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",X),n.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ge=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?xn:dn,Ge=_.stencil?Cs:Ui);let qe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qe),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Pt(f.textureWidth,f.textureHeight,{format:vi,type:yi,depthTexture:new Qi(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,t,Re),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Pt(d.framebufferWidth,d.framebufferHeight,{format:vi,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),G.setContext(n),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(A){for(let re=0;re<A.removed.length;re++){let Re=A.removed[re],Ge=S.indexOf(Re);Ge>=0&&(S[Ge]=null,w[Ge].disconnect(Re))}for(let re=0;re<A.added.length;re++){let Re=A.added[re],Ge=S.indexOf(Re);if(Ge===-1){for(let qe=0;qe<w.length;qe++)if(qe>=S.length){S.push(Re),Ge=qe;break}else if(S[qe]===null){S[qe]=Re,Ge=qe;break}if(Ge===-1)break}let le=w[Ge];le&&le.connect(Re)}}function Y(A,re){re===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(re.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(n===null)return;let re=A.near,Re=A.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),N.near=U.near=R.near=re,N.far=U.far=R.far=Re,(H!==N.near||q!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,q=N.far),N.layers.mask=A.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ge=A.parent,le=N.cameras;Y(N,Ge);for(let qe=0;qe<le.length;qe++)Y(le[qe],Ge);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&A.isPerspectiveCamera&&(I={camera:A,fov:A.fov,zoom:A.zoom}),te(A,N,Ge)};function te(A,re,Re){Re===null?A.matrix.copy(re.matrixWorld):(A.matrix.copy(Re.matrixWorld),A.matrix.invert(),A.matrix.multiply(re.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(re.projectionMatrix),A.projectionMatrixInverse.copy(re.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Ys*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(A){return g[A]};let ce=null;function be(A,re){if(u=re.getViewerPose(c||a),p=re,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ge=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,Ge=!0);for(let Xe=0;Xe<Re.length;Xe++){let ct=Re[Xe],et=null;if(d!==null)et=d.getViewport(ct);else{let xe=h.getViewSubImage(f,ct);et=xe.viewport,Xe===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ne=O[Xe];ne===void 0&&(ne=new Ht,ne.layers.enable(Xe),ne.viewport=new dt,O[Xe]=ne),ne.matrix.fromArray(ct.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ct.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(et.x,et.y,et.width,et.height),Xe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ge===!0&&N.cameras.push(ne)}let le=n.enabledFeatures;if(le&&le.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Xe=h.getDepthInformation(Re[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,n.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<Re.length;Xe++){let ct=Re[Xe].camera;if(ct){let et=g[ct];et||(et=new aa,g[ct]=et);let ne=h.getCameraImage(ct);et.sourceTexture=ne}}}}for(let Re=0;Re<w.length;Re++){let Ge=S[Re],le=w[Re];Ge!==null&&le!==void 0&&le.update(Ge,re,c||a)}ce&&ce(A,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}let G=new Ig;G.setAnimationLoop(be),this.setAnimationLoop=function(A){ce=A},this.dispose=function(){}}},QS=new Ve,Gg=new lt;Gg.set(-1,0,0,0,1,0,0,0,1);function jS(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,op(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===di&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===di&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(QS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===di&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function eb(s,e,t,i){let n={},r={};function a(_,y){let M=y.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,y){let M=n[_.id];M===void 0&&(p(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(_,w);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=s.createBuffer(),M=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=n[_.id],M=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let E=M[S];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)u(E[I],S,I,w);else u(E,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,y,M,w){if(f(_,y,M,w)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){let R=x[I],U=v(R,!0);h(R,_.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,w){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let E=w[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],E,R)===!0&&(I=!0);return I}return d(S,w,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,w=16;for(let x=0,E=y.length;x<E;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,U=I.length;R<U;R++){let O=I[R],N=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(y[x])||Array.isArray(O.value),q=M;for(let X=0,Q=N.length;X<Q;X++){let Y=N[X],te=v(Y,H),ce=M%w,be=ce%te.boundary,G=ce+be;M+=be,G!==0&&w-G<te.storage&&(M+=w-G),X===0&&(q=M),M+=te.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((M-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let S=M%w;return S>0&&(M+=w-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function ib(){return Bn===null&&(Bn=new Qt(tb,16,16,_n,qt),Bn.name="DFG_LUT",Bn.minFilter=ot,Bn.magFilter=ot,Bn.wrapS=mi,Bn.wrapT=mi,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var lc=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([wl,Tl,Ra]),g=new Set([yi,Ui,gr,Cs,bl,El]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,N=null,H=null,q=null;this._outputColorSpace=$t;let Z=0,X=0,Q=null,Y=-1,te=null,ce=new dt,be=new dt,G=null,A=new he(0),re=0,Re=t.width,Ge=t.height,le=1,qe=null,bt=null,Xe=new dt(0,0,Re,Ge),ct=new dt(0,0,Re,Ge),et=!1,ne=new Cn,xe=new ia,fe=!1,Le=!1,Me=new Ve,rt=new C,Ye=new dt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function ze(){return Q===null?le:1}let F=i;function Et(b,L){return t.getContext(b,L)}let ft,Tt,ue,Ut,$e,tt,P,T,k,se,ie,de,ge,$,j,ye,Oe,D,J,oe,pe,me,Ce;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let L="webgl2";if(F=Et(L,b),F===null)throw Et(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(b){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),We("WebGLRenderer: "+b.message),b}function Qe(){ft=new pM(F),ft.init(),pe=new Vg(F,ft),Tt=new nM(F,ft,e,pe),ue=new ZS(F,ft),Tt.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),N=F.createFramebuffer(),H=F.createFramebuffer(),q=F.createFramebuffer(),Ut=new vM(F),$e=new NS,tt=new JS(F,ft,ue,$e,Tt,pe,Ut),P=new dM(R),T=new g_(F),me=new tM(F,T),k=new mM(F,T,Ut,me),se=new _M(F,k,T,me,Ut),D=new xM(F,Tt,tt),j=new sM($e),ie=new DS(R,P,ft,Tt,me,j),de=new jS(R,$e),ge=new FS,$=new GS(ft),Oe=new eM(R,P,ue,se,p,l),ye=new YS(R,se,Tt),Ce=new eb(F,Ut,Tt,ue),J=new iM(F,ft,Ut),oe=new gM(F,ft,Ut),Ut.programs=ie.programs,R.capabilities=Tt,R.extensions=ft,R.properties=$e,R.renderLists=ge,R.shadowMap=ye,R.state=ue,R.info=Ut}v!==yi&&(I=new MM(v,t.width,t.height,o,n,r));let ae=new Ap(R,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(b){b===void 0||b===le||(le=b,this.setSize(Re,Ge,!1))},this.getSize=function(b){return b.set(Re,Ge)},this.setSize=function(b,L,z=!0){if(ae.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=b,Ge=L,t.width=Math.floor(b*le),t.height=Math.floor(L*le),z===!0&&(t.style.width=b+"px",t.style.height=L+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Re*le,Ge*le).floor()},this.setDrawingBufferSize=function(b,L,z){Re=b,Ge=L,le=z,t.width=Math.floor(b*z),t.height=Math.floor(L*z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(v===yi){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ce)},this.getViewport=function(b){return b.copy(Xe)},this.setViewport=function(b,L,z,V){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,L,z,V),ue.viewport(ce.copy(Xe).multiplyScalar(ze()).round())},this.getScissor=function(b){return b.copy(ct)},this.setScissor=function(b,L,z,V){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,L,z,V),ue.scissor(be.copy(ct).multiplyScalar(ze()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(b){ue.setScissorTest(et=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){bt=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,z=!0){let V=0;if(b){let W=!1;if(Q!==null){let ve=Q.texture.format;W=m.has(ve)}if(W){let ve=Q.texture.type,Ne=g.has(ve),Se=Oe.getClearColor(),we=Oe.getClearAlpha(),Ze=Se.r,it=Se.g,vt=Se.b;Ne?(_[0]=Ze,_[1]=it,_[2]=vt,_[3]=we,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Ze,y[1]=it,y[2]=vt,y[3]=we,F.clearBufferiv(F.COLOR,0,y))}else V|=F.COLOR_BUFFER_BIT}L&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),I!==null&&I.dispose(),Oe.dispose(),ge.dispose(),$.dispose(),tt.dispose(),$e.dispose(),P.dispose(),se.dispose(),k.dispose(),me.dispose(),Ce.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",gc),ae.removeEventListener("sessionend",vc),rn.stop()};function ut(b){b.preventDefault(),Qr("WebGLRenderer: Context Lost."),U=!0}function ke(){Qr("WebGLRenderer: Context Restored."),U=!1;let b=Ut.autoReset,L=ye.enabled,z=ye.autoUpdate,V=ye.needsUpdate,W=ye.type;Qe(),Ut.autoReset=b,ye.enabled=L,ye.autoUpdate=z,ye.needsUpdate=V,ye.type=W}function Ee(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function mt(b){let L=b.target;L.removeEventListener("dispose",mt),zt(L)}function zt(b){ti(b),$e.remove(b)}function ti(b){let L=$e.get(b).programs;L!==void 0&&(L.forEach(function(z){ie.releaseProgram(z)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,z,V,W,ve){L===null&&(L=at);let Ne=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=_e(b,L,z,V,W);ue.setMaterial(V,Ne);let we=z.index,Ze=1;if(V.wireframe===!0){if(we=k.getWireframeAttribute(z),we===void 0)return;Ze=2}let it=z.drawRange,vt=z.attributes.position,Te=it.start*Ze,nt=(it.start+it.count)*Ze;ve!==null&&(Te=Math.max(Te,ve.start*Ze),nt=Math.min(nt,(ve.start+ve.count)*Ze)),we!==null?(Te=Math.max(Te,0),nt=Math.min(nt,we.count)):vt!=null&&(Te=Math.max(Te,0),nt=Math.min(nt,vt.count));let Lt=nt-Te;if(Lt<0||Lt===1/0)return;me.setup(W,V,Se,z,we);let wt,yt=J;if(we!==null&&(wt=T.get(we),yt=oe,yt.setIndex(wt)),W.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*ze()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(W.isLine){let Si=V.linewidth;Si===void 0&&(Si=1),ue.setLineWidth(Si*ze()),W.isLineSegments?yt.setMode(F.LINES):W.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else W.isPoints?yt.setMode(F.POINTS):W.isSprite&&yt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Si=W._multiDrawStarts,He=W._multiDrawCounts,Ci=W._multiDrawCount,At=we?T.get(we).bytesPerElement:1,Ls=$e.get(V).currentProgram.getUniforms();for(let bi=0;bi<Ci;bi++)Ls.setValue(F,"_gl_DrawID",bi),yt.render(Si[bi]/At,He[bi])}else if(W.isInstancedMesh)yt.renderInstances(Te,Lt,W.count);else if(z.isInstancedBufferGeometry){let Si=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,He=Math.min(z.instanceCount,Si);yt.renderInstances(Te,Lt,He)}else yt.render(Te,Lt)};function mc(b,L,z,V){O!==null&&b.isNodeMaterial&&O.setObject(V,b),fe===!0&&j.setState(b,z,!1),b.transparent===!0&&b.side===Nt&&b.forceSinglePass===!1?(b.side=di,b.needsUpdate=!0,ss(b,L,V),b.side=es,b.needsUpdate=!0,ss(b,L,V),b.side=Nt):ss(b,L,V)}this.compile=function(b,L,z=null){z===null&&(z=b),O!==null&&O.renderStart(b,L,z),S=$.get(z),S.init(L),E.push(S),z.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),b!==z&&b.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Le=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Le),fe===!0&&j.setGlobalState(this.clippingPlanes,L),O!==null&&ye.render(S.state.shadowsArray,z,L);let V=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let Se=ve[Ne];mc(Se,z,L,W),V.add(Se)}else mc(ve,z,L,W),V.add(ve)}),S=E.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(b,L,z=null){let V=this.compile(b,L,z);return new Promise(W=>{function ve(){if(V.forEach(function(Ne){let we=$e.get(Ne).currentProgram;(we===void 0||we.isReady())&&V.delete(Ne)}),V.size===0){W(b);return}setTimeout(ve,10)}ft.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Sn=null;function Sf(b){Sn&&Sn(b)}function gc(){rn.stop()}function vc(){rn.start()}let rn=new Ig;rn.setAnimationLoop(Sf),typeof self!="undefined"&&rn.setContext(self),this.setAnimationLoop=function(b){Sn=b,ae.setAnimationLoop(b),b===null?rn.stop():rn.start()},ae.addEventListener("sessionstart",gc),ae.addEventListener("sessionend",vc),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(b,L);let z=ae.enabled===!0&&ae.isPresenting===!0,V=I!==null&&(Q===null||z)&&I.begin(R,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,Q),S=$.get(b,E.length),S.init(L),S.state.textureUnits=tt.getTextureUnits(),E.push(S),Me.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?xe.setFromArrayCamera(L):ne.setFromProjectionMatrix(Me,Bi,L.reversedDepth),Le=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Le),w=ge.get(b,x.length),w.init(),x.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&Sr(Ne,L,-1/0,R.sortObjects)}Sr(b,L,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(qe,bt),xt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,xt&&Oe.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),fe===!0&&j.beginShadows();let W=S.state.shadowsArray;if(ye.render(W,b,L),fe===!0&&j.endShadows(),(V&&I.hasRenderPass())===!1){let Ne=w.opaque,Se=w.transmissive;if(S.setupLights(),L.isArrayCamera){let we=L.cameras;if(Se.length>0)for(let Ze=0,it=we.length;Ze<it;Ze++){let vt=we[Ze];Wa(Ne,Se,b,vt)}xt&&Oe.render(b);for(let Ze=0,it=we.length;Ze<it;Ze++){let vt=we[Ze];br(w,b,vt,vt.viewport)}}else Se.length>0&&Wa(Ne,Se,b,L),xt&&Oe.render(b),br(w,b,L)}Q!==null&&X===0&&(tt.updateMultisampleRenderTarget(Q),tt.updateRenderTargetMipmap(Q)),V&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),me.resetDefaultState(),Y=-1,te=null,E.pop(),E.length>0?(S=E[E.length-1],tt.setTextureUnits(S.state.textureUnits),fe===!0&&j.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function Sr(b,L,z,V){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Ne=L.isArrayCamera?xe:ne;if(!b.frustumCulled||b.intersectsFrustum(Ne)){V&&Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);let Se=se.update(b),we=b.material;we.visible&&w.push(b,Se,we,z,Ye.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Ne=L.isArrayCamera?xe:ne;if(!b.frustumCulled||b.intersectsFrustum(Ne)){let Se=se.update(b),we=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ye.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ye.copy(Se.boundingSphere.center)),Ye.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(we)){let Ze=Se.groups;for(let it=0,vt=Ze.length;it<vt;it++){let Te=Ze[it],nt=we[Te.materialIndex];nt&&nt.visible&&w.push(b,Se,nt,z,Ye.z,Te,L)}}else we.visible&&w.push(b,Se,we,z,Ye.z,null,L)}}}let ve=b.children;for(let Ne=0,Se=ve.length;Ne<Se;Ne++)Sr(ve[Ne],L,z,V)}function br(b,L,z,V){let{opaque:W,transmissive:ve,transparent:Ne}=b;S.setupLightsView(z),fe===!0&&j.setGlobalState(R.clippingPlanes,z),V&&ue.viewport(ce.copy(V)),W.length>0&&Ps(W,L,z),ve.length>0&&Ps(ve,L,z),Ne.length>0&&Ps(Ne,L,z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Wa(b,L,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Te=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Pt(1,1,{generateMipmaps:!0,type:Te?qt:yi,minFilter:Ai,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ve=S.state.transmissionRenderTarget[V.id],Ne=V.viewport||ce;ve.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),we=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(A),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),xt&&Oe.render(z);let it=R.toneMapping;R.toneMapping=vn;let vt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),fe===!0&&j.setGlobalState(R.clippingPlanes,V),Ps(b,z,V),tt.updateMultisampleRenderTarget(ve),tt.updateRenderTargetMipmap(ve),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let nt=0,Lt=L.length;nt<Lt;nt++){let wt=L[nt],{object:yt,geometry:Si,material:He,group:Ci}=wt;if(He.side===Nt&&yt.layers.test(V.layers)){let At=He.side;He.side=di,He.needsUpdate=!0,Is(yt,z,V,Si,He,Ci),He.side=At,He.needsUpdate=!0,Te=!0}}Te===!0&&(tt.updateMultisampleRenderTarget(ve),tt.updateRenderTargetMipmap(ve))}R.setRenderTarget(Se,we,Ze),R.setClearColor(A,re),vt!==void 0&&(V.viewport=vt),R.toneMapping=it}function Ps(b,L,z){let V=L.isScene===!0?L.overrideMaterial:null;for(let W=0,ve=b.length;W<ve;W++){let Ne=b[W],{object:Se,geometry:we,group:Ze}=Ne,it=Ne.material;it.allowOverride===!0&&V!==null&&(it=V),Se.layers.test(z.layers)&&Is(Se,L,z,we,it,Ze)}}function Is(b,L,z,V,W,ve){O!==null&&W.isNodeMaterial&&O.setObject(b,W),b.onBeforeRender(R,L,z,V,W,ve),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(R,L,z,V,b,ve),W.transparent===!0&&W.side===Nt&&W.forceSinglePass===!1?(W.side=di,W.needsUpdate=!0,R.renderBufferDirect(z,L,V,W,b,ve),W.side=es,W.needsUpdate=!0,R.renderBufferDirect(z,L,V,W,b,ve),W.side=Nt):R.renderBufferDirect(z,L,V,W,b,ve),b.onAfterRender(R,L,z,V,W,ve)}function Er(b){let L=0;for(let z of b)z.texture!==null&&L++;return L}function ss(b,L,z){L.isScene!==!0&&(L=at);let V=$e.get(b),W=S.state.lights,ve=S.state.shadowsArray,Ne=W.state.version,Se=ie.getParameters(b,W.state,ve,L,z,S.state.lightProbeGridArray),we=ie.getProgramCacheKey(Se),Ze=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let it=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=P.get(b.envMap||V.environment,it),V.envMapRotation=V.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Ze===void 0&&(b.addEventListener("dispose",mt),Ze=new Map,V.programs=Ze,V.programVariants=new Map);let vt=Ze.get(we);if(vt!==void 0){if(V.currentProgram===vt&&V.lightsStateVersion===Ne)return ee(b,Se),vt}else Se.uniforms=ie.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,z,Se),b.onBeforeCompile(Se,R),vt=ie.acquireProgram(Se,we),Ze.set(we,vt),V.uniforms=Se.uniforms;let Te=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=j.uniform),ee(b,Se),V.needsLights=Ke(b),V.lightsStateVersion=Ne,V.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.sunLights.value=W.state.sun,Te.sunLightShadows.value=W.state.sunShadow,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.sunShadowMatrix.value=W.state.sunShadowMatrix,Te.sunShadowCascade.value=W.state.sunShadowCascade,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Er(S.state.lightProbeGridArray),V.currentProgram=vt,V.uniformsList=null,vt}function xc(b,L,z,V,W){let ve=$e.get(b),Ne=ve.currentProgram.id+","+V+","+W,Se=ve.programVariants.get(Ne);return Se===void 0?(Se=ss(b,L,z),ve.programVariants.set(Ne,Se)):(ve.currentProgram=Se,ve.uniformsList=null,ve.outputColorSpace=V,ve.toneMapping=W),Se}function B(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=Ua.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function ee(b,L){let z=$e.get(b);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function _e(b,L,z,V,W){L.isScene!==!0&&(L=at),tt.resetTextureUnits();let ve=L.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,Se=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:_t.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ze=P.get(V.envMap||Ne,we),it=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!z.morphAttributes.position,nt=!!z.morphAttributes.normal,Lt=!!z.morphAttributes.color,wt=vn;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(wt=R.toneMapping);let yt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Si=yt!==void 0?yt.length:0,He=$e.get(V),Ci=S.state.lights;if(fe===!0&&(Le===!0||b!==te)){let Ft=b===te&&V.id===Y;j.setState(V,b,Ft)}let At=!1,Ls=!1;V.version===He.__version?He.needsLights&&He.lightsStateVersion!==Ci.state.version||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==Ze||V.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==j.numPlanes||He.numIntersection!==j.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==vt||He.morphTargets!==Te||He.morphNormals!==nt||He.morphColors!==Lt||He.morphTargetsCount!==Si||He.numLightProbeGrids!==Er(S.state.lightProbeGridArray)?At=!0:(He.outputColorSpace!==Se||He.toneMapping!==wt)&&(Ls=!0):(At=!0,He.__version=V.version);let bi=He.currentProgram;(At===!0||Ls===!0)&&(bi=Ls===!0?xc(V,L,W,Se,wt):ss(V,L,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,bi,He));let _c=!1,rs=!1,Ds=!1,St=bi.getUniforms(),ui=He.uniforms;if(ue.useProgram(bi.program)&&(_c=!0,rs=!0,Ds=!0),V.id!==Y&&(Y=V.id,rs=!0),_c||te!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),St.setValue(F,"projectionMatrix",b.projectionMatrix),St.setValue(F,"viewMatrix",b.matrixWorldInverse);let ii=St.map.cameraPosition;ii!==void 0&&ii.setValue(F,rt.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,rs=!0,Ds=!0)}if(He.needsLights&&(Ci.state.sunShadowMap.length>0&&St.setValue(F,"sunShadowMap",Ci.state.sunShadowMap,tt),Ci.state.directionalShadowMap.length>0&&St.setValue(F,"directionalShadowMap",Ci.state.directionalShadowMap,tt),Ci.state.spotShadowMap.length>0&&St.setValue(F,"spotShadowMap",Ci.state.spotShadowMap,tt),Ci.state.pointShadowMap.length>0&&St.setValue(F,"pointShadowMap",Ci.state.pointShadowMap,tt)),W.isSkinnedMesh){St.setOptional(F,W,"bindMatrix"),St.setOptional(F,W,"bindMatrixInverse");let Ft=W.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),St.setValue(F,"boneTexture",Ft.boneTexture,tt))}W.isBatchedMesh&&(St.setOptional(F,W,"batchingTexture"),St.setValue(F,"batchingTexture",W._matricesTexture,tt),St.setOptional(F,W,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",W._indirectTexture,tt),St.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",W._colorsTexture,tt));let an=z.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&D.update(W,z,bi),(rs||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,St.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(ui.envMapIntensity.value=L.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=ib()),rs){if(St.setValue(F,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&De(ui,Ds),ve&&V.fog===!0&&de.refreshFogUniforms(ui,ve),de.refreshMaterialUniforms(ui,V,le,Ge,S.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){let Ft=M,ii=0;for(let bn of S.state.lightProbeGridArray)bn.texture!==null&&(Ft.textures[ii]=bn.texture,Ft.min[ii]=bn.boundingBox.min,Ft.max[ii]=bn.boundingBox.max,Ft.resolution[ii]=bn.resolution,Ft.intensity[ii]=bn.intensity,ii++);for(let bn in Ft)Ft[bn].length=ii;ui.probesSH.value=Ft.textures,ui.probesMin.value=Ft.min,ui.probesMax.value=Ft.max,ui.probesResolution.value=Ft.resolution,ui.probesIntensity.value=Ft.intensity}Ua.upload(F,B(He),ui,tt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ua.upload(F,B(He),ui,tt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(F,"center",W.center),St.setValue(F,"modelViewMatrix",W.modelViewMatrix),St.setValue(F,"normalMatrix",W.normalMatrix),St.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ft=V.uniformsGroups;for(let ii=0,bn=Ft.length;ii<bn;ii++){let Up=Ft[ii];Ce.update(Up,bi),Ce.bind(Up,bi)}}return bi}function De(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Ke(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,L,z){let V=$e.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$e.get(b.texture).__webglTexture=L,$e.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let z=$e.get(b);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,z=0){Q=b,Z=L,X=z;let V=null,W=!1,ve=!1;if(b){let Se=$e.get(b);if(Se.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),ce.copy(b.viewport),be.copy(b.scissor),G=b.scissorTest,ue.viewport(ce),ue.scissor(be),ue.setScissorTest(G),Y=-1;return}else if(Se.__webglFramebuffer===void 0)tt.setupRenderTarget(b);else if(Se.__hasExternalTextures)tt.rebindTextures(b,$e.get(b.texture).__webglTexture,$e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let it=b.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&$e.has(it)&&(b.width!==it.image.width||b.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(b)}}let we=b.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let Ze=$e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[L])?V=Ze[L][z]:V=Ze[L],W=!0):b.samples>0&&tt.useMultisampledRTT(b)===!1?V=$e.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[z]:V=Ze,ce.copy(b.viewport),be.copy(b.scissor),G=b.scissorTest}else ce.copy(Xe).multiplyScalar(le).round(),be.copy(ct).multiplyScalar(le).round(),G=et;if(z!==0&&(V=N),ue.bindFramebuffer(F.FRAMEBUFFER,V)&&ue.drawBuffers(b,V),ue.viewport(ce),ue.scissor(be),ue.setScissorTest(G),W){let Se=$e.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,Se.__webglTexture,z)}else if(ve){let Se=L;for(let we=0;we<b.textures.length;we++){let Ze=$e.get(b.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ze.__webglTexture,z,Se)}}else if(b!==null&&z!==0){let Se=$e.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,z)}Y=-1};function ht(b){let L=$e.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Tt.textureFormatReadable(b.format),L.__typeReadable=Tt.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,z,V,W,ve,Ne,Se=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(we=we[Ne]),Array.isArray(we)&&(we=we[0]),we){let Ze=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,we);try{let it=b.textures[Se],vt=it.format,Te=it.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let nt=ht(it);if(nt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-V&&z>=0&&z<=b.height-W&&F.readPixels(L,z,V,W,pe.convert(vt),pe.convert(Te),ve)}finally{ue.bindFramebuffer(F.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(b,L,z,V,W,ve,Ne,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(we=we[Ne]),Array.isArray(we)&&(we=we[0]),we)if(L>=0&&L<=b.width-V&&z>=0&&z<=b.height-W){let Ze=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,we);let it=b.textures[Se],vt=it.format,Te=it.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let nt=ht(it);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(L,z,V,W,pe.convert(vt),pe.convert(Te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(F.READ_FRAMEBUFFER,Ze);let wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Q0(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Lt),F.deleteSync(wt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,z=0){let V=Math.pow(2,-z),W=Math.floor(b.image.width*V),ve=Math.floor(b.image.height*V),Ne=L!==null?L.x:0,Se=L!==null?L.y:0;tt.setTexture2D(b,0),ue.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,Ne,Se,W,ve),ue.unbindTexture()},this.copyTextureToTexture=function(b,L,z=null,V=null,W=0,ve=0){let Ne,Se,we,Ze,it,vt,Te,nt,Lt,wt=b.isCompressedTexture?b.mipmaps[ve]:b.image;if(z!==null)Ne=z.max.x-z.min.x,Se=z.max.y-z.min.y,we=z.isBox3?z.max.z-z.min.z:1,Ze=z.min.x,it=z.min.y,vt=z.isBox3?z.min.z:0;else{let St=Math.pow(2,-W);Ne=Math.floor(b.width*St),Se=Math.floor(b.height*St),b.isDataArrayTexture?we=wt.depth:b.isData3DTexture?we=Math.floor(wt.depth*St):we=1,Ze=0,it=0,vt=0}V!==null?(Te=V.x,nt=V.y,Lt=V.z):(Te=0,nt=0,Lt=0);let yt=pe.convert(L.format),Si=pe.convert(L.type),He;L.isData3DTexture?(tt.setTexture3D(L,0),He=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(tt.setTexture2DArray(L,0),He=F.TEXTURE_2D_ARRAY):(tt.setTexture2D(L,0),He=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let Ci=ue.getParameter(F.UNPACK_ROW_LENGTH),At=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),Ls=ue.getParameter(F.UNPACK_SKIP_PIXELS),bi=ue.getParameter(F.UNPACK_SKIP_ROWS),_c=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),ue.pixelStorei(F.UNPACK_SKIP_ROWS,it),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let rs=b.isDataArrayTexture||b.isData3DTexture,Ds=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let St=$e.get(b),ui=$e.get(L),an=$e.get(St.__renderTarget),Ft=$e.get(ui.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let ii=0;ii<we;ii++)rs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.get(b).__webglTexture,W,vt+ii),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.get(L).__webglTexture,ve,Lt+ii)),F.blitFramebuffer(Ze,it,Ze+Ne,it+Se,Te,nt,Te+Ne,nt+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||$e.has(b)){let St=$e.get(b),ui=$e.get(L);ue.bindFramebuffer(F.READ_FRAMEBUFFER,H),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let an=0;an<we;an++)rs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,W,vt+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,W),Ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ui.__webglTexture,ve,Lt+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ui.__webglTexture,ve),W!==0?F.blitFramebuffer(Ze,it,Ze+Ne,it+Se,Te,nt,Te+Ne,nt+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Ds?F.copyTexSubImage3D(He,ve,Te,nt,Lt+an,Ze,it,Ne,Se):F.copyTexSubImage2D(He,ve,Te,nt,Ze,it,Ne,Se);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ds?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(He,ve,Te,nt,Lt,Ne,Se,we,yt,Si,wt.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(He,ve,Te,nt,Lt,wt.width,wt.height,we,yt,wt.data):F.texSubImage3D(He,ve,Te,nt,Lt,Ne,Se,we,yt,Si,wt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ve,Te,nt,Ne,Se,yt,Si,wt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ve,Te,nt,wt.width,wt.height,yt,wt.data):F.texSubImage2D(F.TEXTURE_2D,ve,Te,nt,Ne,Se,yt,Si,wt);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Ci),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ls),ue.pixelStorei(F.UNPACK_SKIP_ROWS,bi),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,_c),ve===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(He),ue.unbindTexture()},this.initRenderTarget=function(b){$e.get(b).__webglFramebuffer===void 0&&tt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?tt.setTextureCube(b,0):b.isData3DTexture?tt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?tt.setTexture2DArray(b,0):tt.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){Z=0,X=0,Q=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var nb="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",sb=1/48,Kh=(s,e,t={})=>new je(Je({vertexShader:nb,fragmentShader:s,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1},t)),Qh=class{constructor(e,t=!1){this.cine=t,this.R=e;let i=e.getContext();this.pronta=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.scena=new hi,this.cam=new Ni,this.quadro=new Be(new Zi(2,2)),this.quadro.frustumCulled=!1,this.scena.add(this.quadro),this.vp=new Ve,this.vpP=new Ve,this.pos=new C,this.dir=new C,this.posP=new C,this.dirP=new C(0,0,-1),this.mondo=new C,this.mondoP=new C,this.nuova=!0,this.tempo=0,this.forza=1,this.scia=Kh(`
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
      }`,{uT:{value:null},uZ:{value:null},uInv:{value:new Ve},uPrima:{value:new Ve},uSposta:{value:new C},uPosa:{value:1},uTerraY:{value:-1e4},uSeme:{value:0},uLungo:{value:new K},uPiani:{value:new K}},{defines:{CAMPIONI:9}}),this.giu=Kh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uPrimo, uEsp;
      vec3 t(float x, float y){ vec3 c = min(texture2D(uT, vU + vec2(x, y) * uP).rgb, vec3(60.0)); return c; }
      vec4 m(vec3 a, vec3 b, vec3 c, vec3 d, float k){ vec3 o = (a + b + c + d) * 0.25; float w = k * mix(1.0, 1.0 / (1.0 + max(o.r, max(o.g, o.b)) * uEsp), uPrimo); return vec4(o * w, w); }
      void main(){
        vec3 a=t(-2.,2.),b=t(0.,2.),c=t(2.,2.),d=t(-2.,0.),e=t(0.,0.),f=t(2.,0.),g=t(-2.,-2.),h=t(0.,-2.),i=t(2.,-2.),j=t(-1.,1.),k=t(1.,1.),l=t(-1.,-1.),n=t(1.,-1.);
        vec4 s = m(j,k,l,n,0.5) + m(a,b,d,e,0.125) + m(b,c,e,f,0.125) + m(d,e,g,h,0.125) + m(e,f,h,i,0.125); vec3 o = s.rgb / s.a;
        float y = max(o.r, max(o.g, o.b)) * uEsp; if (uPrimo > 0.5) o *= smoothstep(1.1, 3.2, y);
        gl_FragColor = vec4(max(o, 0.0), 1.0);
      }`,{uT:{value:null},uP:{value:new K},uPrimo:{value:0},uEsp:{value:1}}),this.su=Kh(`
      varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform float uK;
      void main(){ vec3 c = texture2D(uT, vU).rgb * 4.0;
        c += (texture2D(uT, vU + vec2(uP.x, 0.)).rgb + texture2D(uT, vU - vec2(uP.x, 0.)).rgb + texture2D(uT, vU + vec2(0., uP.y)).rgb + texture2D(uT, vU - vec2(0., uP.y)).rgb) * 2.0;
        c += texture2D(uT, vU + uP).rgb + texture2D(uT, vU - uP).rgb + texture2D(uT, vU + uP * vec2(1., -1.)).rgb + texture2D(uT, vU + uP * vec2(-1., 1.)).rgb;
        gl_FragColor = vec4(c / 16.0 * uK, 1.0); }`,{uT:{value:null},uP:{value:new K},uK:{value:1}},{blending:_i,blendSrc:Wt,blendDst:Wt,blendEquation:Dn,transparent:!0}),this.stampa=Kh(`
      varying vec2 vU; uniform sampler2D uT, uB, uL; uniform vec2 uLungo; uniform vec3 uAlza, uGamma, uGuad; uniform float uSat, uAsp, uSeme, uGrana, uBagliore;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 r = vU - 0.5; float r2 = dot(r * vec2(uAsp, 1.0), r * vec2(uAsp, 1.0));
        vec2 a = r * r2 * 1.1 / uLungo.y;                                   // frangia di colore: solo agli angoli, sotto il pixel
        vec3 c = vec3(texture2D(uT, vU + a).r, texture2D(uT, vU).g, texture2D(uT, vU - a).b);
        vec3 b = texture2D(uB, vU).rgb, lar = texture2D(uL, vU).rgb;
        c += b * uBagliore + lar * vec3(1.0, 0.62, 0.38) * uBagliore * 0.35;
        // riflessi interni delle lenti: la luce forte torna, debole, dal lato opposto
        vec2 f = 0.5 - r; vec3 g = texture2D(uL, 0.5 + (f - 0.5) * 0.62).rgb * vec3(0.5, 0.9, 0.75) + texture2D(uL, 0.5 + (f - 0.5) * 1.55).rgb * vec3(0.9, 0.55, 0.35); c += g * 0.006 * smoothstep(0.75, 0.1, length(r));
        c *= 1.0 / pow(1.0 + r2 * 0.17, 2.0);                               // caduta di luce naturale (coseno alla quarta)
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 t = pow(max(gl_FragColor.rgb * uGuad + uAlza * (1.0 - gl_FragColor.rgb), 0.0), 1.0 / uGamma);   // correzione colore della tratta
        gl_FragColor.rgb = clamp(mix(vec3(dot(t, vec3(0.2126, 0.7152, 0.0722))), t, uSat), 0.0, 1.0);
        float y = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114)), n = h(gl_FragCoord.xy + uSeme * 61.7) + h(gl_FragCoord.xy * 1.37 + uSeme * 17.3) - 1.0;
        gl_FragColor.rgb += n * uGrana * (0.35 + 2.6 * y * (1.0 - y));       // spezza anche le bande nel cielo
      }`,{uT:{value:null},uB:{value:null},uL:{value:null},uLungo:{value:new K},uAlza:{value:new C},uGamma:{value:new C(1,1,1)},uGuad:{value:new C(1,1,1)},uSat:{value:1},uAsp:{value:1.78},uSeme:{value:0},uGrana:{value:.013},uBagliore:{value:.055}},{toneMapped:!0})}tinta(e){if(!e)return;let t=this.stampa.uniforms;t.uAlza.value.fromArray(e.alza),t.uGamma.value.fromArray(e.gamma),t.uGuad.value.fromArray(e.guadagna),t.uSat.value=e.satura}misura(e,t,i){if(!this.pronta)return;let n=i==="alto",r=e+"x"+t+i;if(r===this.chiave)return;this.chiave=r,this.libera(),this.w=e,this.h=t,this.nuova=!0;let a={type:qt,depthBuffer:!1,minFilter:ot,magFilter:ot,generateMipmaps:!1},o=new Qi(e,t,Ui);o.minFilter=o.magFilter=Dt,this.A=new Pt(e,t,Mt(Je({},a),{depthBuffer:!0,depthTexture:o,samples:4})),this.B=new Pt(e,t,a),this.P=[];let l=e,c=t;for(let h=0;h<(n?6:5);h++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),this.P.push(new Pt(l,c,a));let u=this.cine?40:n?13:8;this.scia.defines.CAMPIONI!==u&&(this.scia.defines.CAMPIONI=u,this.scia.needsUpdate=!0)}passa(e,t){this.quadro.material=e,this.R.setRenderTarget(t),this.R.render(this.scena,this.cam)}disegna(e,t,i,n,r,a){let o=this.R,l=o.autoClear;t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.mondo.set(i,n,r),this.pos.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(this.dir),o.setRenderTarget(this.A),o.clear(),o.render(e,t);let c=this.nuova||a<=0||this.pos.distanceTo(this.posP)>6+60*a||this.dir.dot(this.dirP)<.985||this.mondo.distanceTo(this.mondoP)>400*a+2,u=this.scia.uniforms,h=this.A;o.autoClear=!1,!c&&this.forza>0&&(u.uT.value=this.A.texture,u.uZ.value=this.A.depthTexture,u.uInv.value.copy(this.vp).invert(),u.uPrima.value.copy(this.vpP),u.uSposta.value.subVectors(this.mondo,this.mondoP),u.uPosa.value=this.forza*sb/a,u.uTerraY.value=n<12?-n:-1e4,u.uSeme.value=this.tempo%64,u.uLungo.value.set(this.w,this.h),u.uPiani.value.set(t.near,t.far),this.passa(this.scia,this.B),h=this.B),this.vpP.copy(this.vp),this.posP.copy(this.pos),this.dirP.copy(this.dir),this.mondoP.copy(this.mondo),this.nuova=!1,this.tempo++;let f=this.giu.uniforms,d=this.su.uniforms,p=this.P,v=p.length;f.uEsp.value=o.toneMappingExposure;for(let g=0;g<v;g++){let _=g?p[g-1]:h;f.uT.value=_.texture,f.uP.value.set(1/_.width,1/_.height),f.uPrimo.value=g?0:1,this.passa(this.giu,p[g])}for(let g=v-1;g>0;g--)d.uT.value=p[g].texture,d.uP.value.set(1/p[g].width,1/p[g].height),d.uK.value=.9,this.passa(this.su,p[g-1]);let m=this.stampa.uniforms;m.uT.value=h.texture,m.uB.value=p[0].texture,m.uL.value=p[3].texture,m.uLungo.value.set(this.w,this.h),m.uAsp.value=this.w/this.h,m.uSeme.value=this.tempo%97,this.passa(this.stampa,null),o.autoClear=l}libera(){for(let e of[this.A,this.B,...this.P||[]])e&&(e.depthTexture&&e.depthTexture.dispose(),e.dispose());this.A=this.B=null,this.P=[]}elimina(){this.libera();for(let e of[this.scia,this.giu,this.su,this.stampa])e.dispose();this.quadro.geometry.dispose()}};var nn=[{nome:"mattino",bagnato:.22,tinta:{alza:[0,.002,.002],gamma:[1,1,1.01],guadagna:[1.02,1.01,1],satura:1.06},sole:[27,-118],forza:20,torbido:.9,esposizione:.3,pulito:.88,tinte:[[.9,.97,1.16],[.86,.96,1.2],[.96,1,1.06]],terra:"bari",parte:[.86,.5],rotta:290,scalo:[.385,.352,72,50],base:0,mare:[.003,.017,.027],neb:[125e-7,16e-6,21e-6],cirri:.55,nubi:{n:.8,coperta:.44,tinta:1,spes:1700,vuoto:2600},chiuso:[1,0,0,0],mareNubi:0},{nome:"pomeriggio",bagnato:.1,tinta:{alza:[.004,.002,0],gamma:[1.01,1,.98],guadagna:[1.03,1,.96],satura:1.04},sole:[21,-27],forza:20,torbido:1.5,esposizione:.31,pulito:.8,tinte:[[.95,.98,1.14],[.87,.96,1.2],[.96,1,1.07]],terra:"foggia",luccica:3.2,parte:[.9,.33],rotta:255,base:0,mare:[.004,.022,.032],neb:[16e-6,21e-6,3e-5],cirri:.3,nubi:{n:.8,coperta:.46,tinta:1,spes:1800,vuoto:2400},chiuso:[0,1,0,.2],mareNubi:0},{nome:"tramonto",bagnato:.2,tinta:{alza:[.002,.001,.003],gamma:[1,1,1],guadagna:[1.03,1,.95],satura:1.05},sole:[9,38],forza:20,torbido:1.1,esposizione:.58,opposto:.8,tinte:[[1.18,.84,.66],[1.02,.92,.9],[.52,.86,1.24]],terra:"gransasso",parte:[.94,.74],rotta:305,base:600,mare:[.005,.022,.04],neb:[11e-6,15e-6,21e-6],cirri:.9,nubi:{n:.9,coperta:.44,tinta:1,misura:.7,vuoto:1800,spes:1700},mareNubi:0,condensa:1},{nome:"temporale",bagnato:1,tinta:{alza:[0,.003,.008],gamma:[.97,1,1.04],guadagna:[.97,1,1.04],satura:.92},sole:[34,-104],forza:.55,torbido:3,esposizione:2.3,notte:1,terra:"romagna",parte:[.76,.6],rotta:314,base:0,mare:[.002,.005,.009],neb:[24e-6,26e-6,3e-5],cirri:.5,nubi:{n:1,coperta:.62,tinta:1.5,spes:2600,vuoto:1500},mareNubi:0,pioggia:1,chiuso:[1,0,0,-1.869]},{nome:"alba",bagnato:0,tinta:{alza:[.004,.003,.005],gamma:[1.02,1,1.01],guadagna:[1.03,1,.99],satura:1.02},sole:[8,34],forza:20,torbido:1.3,esposizione:.56,opposto:.8,tinte:[[1.22,.84,.74],[1.02,.95,.98],[.74,.97,1.2]],terra:"milano",parte:[.57,.93],rotta:346,scalo:[.545,.735,348,225],chiuso:[0,0,1,0],base:200,mare:[.006,.022,.034],cime:1,neb:[15e-6,19e-6,25e-6],cirri:1,nubi:{n:.35,coperta:.4,tinta:1,vuoto:3e3,spes:1400},mareNubi:0}];var Gi=96,Mn=64,Ha=636e4,ef=644e4,jh=[5802e-9,13558e-9,331e-7],kg=[65e-8,1881e-9,85e-9],cc=40,is=64;function rb(s){let e=new Float32Array(cc*is*3);for(let t=0;t<cc;t++)for(let i=0;i<is;i++){let n=50+79e3*Math.pow(t/(cc-1),2),r=-.18+1.18*i/(is-1),a=Ha+n,o=a*a*(r*r-1)+ef*ef,l=-a*r+Math.sqrt(Math.max(0,o)),c=40,u=(t*is+i)*3;if(r<0&&a*a*(r*r-1)+Ha*Ha>0){e[u]=e[u+1]=e[u+2]=0;continue}let h=0,f=0,d=0;for(let v=0;v<c;v++){let m=l*(v+.5)/c,g=Math.sqrt(a*a+m*m+2*a*m*r)-Ha;h+=Math.exp(-g/8e3),f+=Math.exp(-g/1200),d+=Math.max(0,1-Math.abs(g-25e3)/15e3)}let p=l/c;for(let v=0;v<3;v++)e[u+v]=Math.exp(-(h*jh[v]+f*444e-8*s+d*kg[v])*p)}return e}function za(s,e,t,i){let n=Math.sqrt(Math.min(1,Math.max(0,(e-50)/79e3)))*(cc-1),r=Math.min(1,Math.max(0,(t+.18)/1.18))*(is-1),a=Math.min(cc-2,n|0),o=Math.min(is-2,r|0),l=n-a,c=r-o,u=(a*is+o)*3+i;return(s[u]*(1-c)+s[u+3]*c)*(1-l)+(s[u+is*3]*(1-c)+s[u+is*3+3]*c)*l}var ab=[[.78,1.02,1.38],[.56,1.05,1.8],[.33,1.02,2.75]],ob=[[1.13,.985,.9],[.8,1.02,1.38],[.42,1.02,2.4]];function Wg(s){let[e,t]=[s.sole[0]*Math.PI/180,s.sole[1]*Math.PI/180],i=new C(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),n=rb(s.torbido),r=4e-6*s.torbido,a=.78,o=new Float32Array(Gi*Mn*3),l=1500,c=Math.sin(e),u=Math.cos(e),h=s.notte||0;for(let g=0;g<Mn;g++){let _=Math.pow(g/(Mn-1),2)*Math.PI/2,y=Math.sin(Math.max(_,5e-4)),M=Math.cos(_),w=Ha+l,S=-w*y+Math.sqrt(w*w*(y*y-1)+ef*ef);for(let x=0;x<Gi;x++){let E=y*c+M*u*Math.cos(x/(Gi-1)*Math.PI),I=.0597*(1+E*E),R=a*a,U=.1194*(1-R)*(1+E*E)/((2+R)*Math.pow(1+R-2*a*E,1.5)),O=(g*Gi+x)*3,N=26,H=0,q=0,Z=0,X=0;for(let Q=0;Q<N;Q++){let Y=(Q+1)/N,te=S*Y*Y,ce=te-X,be=X+ce*.5;X=te;let G=Math.sqrt(w*w+be*be+2*w*be*y),A=G-Ha,re=Math.exp(-A/8e3)*ce,Re=Math.exp(-A/1200)*ce;H+=re,q+=Re,Z+=Math.max(0,1-Math.abs(A-25e3)/15e3)*ce;let Ge=(w*c+be*E)/G;for(let le=0;le<3;le++){let qe=Math.exp(-(H*jh[le]+q*r*1.11+Z*kg[le])),bt=za(n,A,Ge,le);o[O+le]+=s.forza*qe*(bt*(re*jh[le]*I+Re*r*U)+.03*(.35*za(n,3e3,Math.max(.03,c+.02),le)+.65*za(n,22e3,Math.max(.06,c+.07),le))*(re*jh[le]+Re*r)*(.35+.65*Math.min(1,c*3+.25)))}}if(s.tinte){let[Q,Y,te]=s.tinte,ce=Math.min(1,_/.55),be=.5+.5*Math.cos(x/(Gi-1)*Math.PI),G=be*be;for(let A=0;A<3;A++){let re=Y[A]+(Q[A]-Y[A])*G;o[O+A]*=re+(te[A]-re)*Math.sqrt(ce)}}if(s.pulito||s.opposto){let Q=o[O]*.2126+o[O+1]*.7152+o[O+2]*.0722,Y=Math.min(1,_/.26),te=Math.min(1,Math.max(0,(_-.26)/.9)),ce=.5-.5*Math.cos(x/(Gi-1)*Math.PI),be=s.pulito||s.opposto*Math.min(1,ce*1.6),G=s.pulito?ab:ob;for(let A=0;A<3;A++){let re=te>0?G[1][A]+(G[2][A]-G[1][A])*te:G[0][A]+(G[1][A]-G[0][A])*Y*(2-Y);o[O+A]+=(Q*(1.16-.16*Y)*re-o[O+A])*be}}if(h){let Q=Math.exp(-_*5)*.01+.0035;o[O]=o[O]*.55+Q*.8,o[O+1]=o[O+1]*.6+Q*.84,o[O+2]=o[O+2]*.7+Q*1.16}}}let f=new Uint16Array(Gi*Mn*4);for(let g=0;g<Gi*Mn;g++){for(let _=0;_<3;_++)f[g*4+_]=ws.toHalfFloat(o[g*3+_]);f[g*4+3]=15360}let d=new Qt(f,Gi,Mn,vi,qt);d.minFilter=d.magFilter=ot,d.needsUpdate=!0;let p=new he(za(n,2e3,c,0),za(n,2e3,c,1),za(n,2e3,c,2)).multiplyScalar(s.forza),v=new he(0,0,0),m=0;for(let g=0;g<Mn-1;g++)for(let _=0;_<Gi;_++){let y=Math.pow((g+.5)/(Mn-1),2)*Math.PI/2,M=Math.sin(y)*Math.cos(y)*(g+.5),w=(g*Gi+_)*3;v.r+=o[w]*M,v.g+=o[w+1]*M,v.b+=o[w+2]*M,m+=M}return v.multiplyScalar(1/m),{lut:d,sole:i,coloreSole:p,ambiente:v}}var Bt=`
uniform sampler2D uLut; uniform vec3 uSole; uniform vec2 uSoleH; uniform vec3 uColSole; uniform vec3 uAmb; uniform vec3 uNeb; uniform vec3 uLampo;
vec3 cieloDir(vec3 d){
  float el = asin(clamp(d.y, 0.0, 1.0));
  float c = clamp(dot(normalize(d.xz + vec2(1e-5)), uSoleH), -1.0, 1.0);
  vec2 uv = vec2(acos(c) * 0.3183099, sqrt(el * 0.6366198));
  return texture2D(uLut, uv * vec2(${((Gi-1)/Gi).toFixed(6)}, ${((Mn-1)/Mn).toFixed(6)}) + vec2(${(.5/Gi).toFixed(6)}, ${(.5/Mn).toFixed(6)})).rgb;
}
vec3 conAria(vec3 col, vec3 dir, float dist){
  vec3 t = exp(-uNeb * dist);
  return col * t + (cieloDir(vec3(dir.x, max(dir.y, 0.012), dir.z)) + uLampo * 0.16) * (1.0 - t);
}`;function qg(s,e){let t=new Ue;t.setAttribute("position",new Fe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new je({uniforms:Mt(Je({},s),{uCirri:{value:.5},uRumori:e.rumori,uStelle:{value:0},uScorri:s.uScorri}),vertexShader:`varying vec3 vDir;
      void main(){ vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0);
        vDir = transpose(mat3(viewMatrix)) * (v.xyz / v.w); gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:Bt+`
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
      }`,depthWrite:!1,depthTest:!0}),n=new Be(t,i);return n.frustumCulled=!1,n.renderOrder=5,n}function pi(s,e,t,i=255,n=!1){let r=new Qt(new Uint8Array([s,e,t,i]),1,1);return n&&(r.colorSpace=$t),r.needsUpdate=!0,r}async function uc(s,{ridotta:e=!1,srgb:t=!1,ripeti:i=!0,aniso:n=1,mip:r=!0}={}){let a,o={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{a=await createImageBitmap(s,o)}catch(c){a=await new Promise((u,h)=>{let f=new Image,d=URL.createObjectURL(s);f.onload=()=>{URL.revokeObjectURL(d),u(f)},f.onerror=()=>{URL.revokeObjectURL(d),h(new Error("immagine non valida"))},f.src=d})}if(e&&Math.max(a.width,a.height)>1024){let c=Math.round(a.width/2),u=Math.round(a.height/2),h=null;try{h=await createImageBitmap(a,Mt(Je({},o),{resizeWidth:c,resizeHeight:u,resizeQuality:"medium"})),h.width!==c&&(h=null)}catch(f){h=null}h||(h=document.createElement("canvas"),h.width=c,h.height=u,h.getContext("2d").drawImage(a,0,0,c,u)),a.close&&a.close(),a=h}let l=new Ot(a);return l.flipY=!1,l.premultiplyAlpha=!1,l.wrapS=l.wrapT=i==="specchio"?Yn:i?Rn:mi,l.minFilter=r?Ai:ot,l.generateMipmaps=r,l.anisotropy=n,t&&(l.colorSpace=$t),l.needsUpdate=!0,l.onUpdate=()=>{a.close&&a.close(),l.onUpdate=null},l}var tf=class{constructor(e){this.base=e,this.blob=new Map,this.vivo=!0}async scarica(e){if(!this.blob.has(e)){let t=fetch(this.base+e).then(i=>{if(!i.ok)throw new Error(e+" "+i.status);return i.blob()});t.catch(()=>this.blob.delete(e)),this.blob.set(e,t)}return this.blob.get(e)}async quota(e,t,i){let n=await uc(await this.scarica(e),{ripeti:"specchio",mip:!1}),r=n.image,a=r.width,o=r.height,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0),r.close&&r.close();let u=c.getImageData(0,0,a,o).data,h=new Uint16Array(a*o);for(let d=0;d<h.length;d++)h[d]=ws.toHalfFloat((t+(i-t)*(u[d*4]*256+u[d*4+1])/65535)/1e3);let f=new Qt(h,a,o,vr,qt);return f.minFilter=f.magFilter=ot,f.wrapS=f.wrapT=Yn,f.needsUpdate=!0,f}async in(e,t,i){try{let n=await uc(await this.scarica(t),i);if(!this.vivo)return n.dispose(),!1;let r=e.value;return e.value=n,r&&r.dispose&&r.dispose(),!0}catch(n){return console.warn("scena: manca",t,n.message),!1}}};function ns(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ue;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Xg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let p=Xg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xg(s){let e,t,i,n=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ri:u.gpuType;if(n===-1&&(n=h),n!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Fe(a,t,i),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);o.setComponent(f+h,p,v)}}else a.set(u.array,l);l+=u.count*t}return n!==void 0&&(o.gpuType=n),o}var lb=new Float64Array(1),Hb=new Int32Array(lb.buffer);var Zg=`
uniform sampler2D uSpec; uniform mat4 uSpecM; uniform float uSpecK, uBagnato;
vec4 specchio(vec3 p, vec2 storto, float sfoca){
  if (uSpecK < 0.01) return vec4(0.0);
  vec4 q = uSpecM * vec4(p, 1.0); vec2 u = q.xy / q.w + storto; vec4 c = texture2D(uSpec, u) * 0.28;
  c += (texture2D(uSpec, u + vec2(0.25, 1.0) * sfoca) + texture2D(uSpec, u - vec2(0.25, 1.0) * sfoca)) * 0.20 + (texture2D(uSpec, u + vec2(-0.4, 2.2) * sfoca) + texture2D(uSpec, u - vec2(-0.4, 2.2) * sfoca)) * 0.16;
  return c * uSpecK;
}`,Yg=1,nf=class{constructor(e){this.u=e,this.cam=new Ht,this.cam.layers.set(Yg),this.cam.matrixAutoUpdate=!1,this.rt=null,this.piano=new Oi,this.cl=new dt,this.q=new dt,this.v=new C,this.m=new C,this.su=new C,this.N=new C(0,1,0),this.meta=new Ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}misura(e,t,i){let n=Math.max(32,Math.round(e*i)),r=Math.max(18,Math.round(t*i));if(!i){this.distruggi();return}this.rt?this.rt.setSize(n,r):(this.rt=new Pt(n,r,{type:qt,minFilter:ot,magFilter:ot}),this.u.uSpec.value=this.rt.texture)}includi(e){e.traverse(this.segna)}segna(e){e.layers.enable(Yg)}disegna(e,t,i,n,r){if(this.u.uSpecK.value=this.rt?r:0,!this.rt||r<.01)return;let a=this.cam,o=i.matrixWorld.elements;a.position.set(i.position.x,2*n-i.position.y,i.position.z),this.m.set(a.position.x-o[8],a.position.y+o[9],a.position.z-o[10]),this.su.set(o[4],-o[5],o[6]),a.up.copy(this.su),a.lookAt(this.m),a.updateMatrix(),a.matrixWorld.copy(a.matrix),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.projectionMatrix.copy(i.projectionMatrix),this.u.uSpecM.value.copy(this.meta).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.piano.setFromNormalAndCoplanarPoint(this.N,this.v.set(0,n-.02,0)).applyMatrix4(a.matrixWorldInverse);let l=this.piano,c=this.cl.set(l.normal.x,l.normal.y,l.normal.z,l.constant),u=a.projectionMatrix.elements,h=this.q;h.set((Math.sign(c.x)+u[8])/u[0],(Math.sign(c.y)+u[9])/u[5],-1,(1+u[10])/u[14]),c.multiplyScalar(2/c.dot(h)),u[2]=c.x,u[6]=c.y,u[10]=c.z+1,u[14]=c.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let f=e.getRenderTarget(),d=e.shadowMap.autoUpdate,p=e.getClearAlpha();e.shadowMap.autoUpdate=!1,this.u.uSpecK.value=0,e.setRenderTarget(this.rt),e.setClearAlpha(0),e.clear(),e.render(t,a),e.setRenderTarget(f),e.setClearAlpha(p),e.shadowMap.autoUpdate=d,this.u.uSpecK.value=r}distruggi(){this.rt&&(this.rt.dispose(),this.rt=null),this.u.uSpecK.value=0}};var $g=700,Kg=1800,Qg=-1100,jg=`
uniform sampler2D uScalo;
// x = sole coperto da alberi ed edifici, y = sottobosco
vec2 ombraScalo(vec2 p){
#ifdef LEGGERO
  return vec2(0.0);      // televisori lenti: niente mappa delle ombre
#else
  vec2 u = vec2(p.x / ${($g*2).toFixed(1)}, (p.y - ${Qg.toFixed(1)}) / ${(Kg*2).toFixed(1)}) + 0.5; if (abs(u.x - 0.5) > 0.498 || abs(u.y - 0.5) > 0.498) return vec2(0.0);
  vec2 e = vec2(1.1 / 1024.0, 1.1 / 2048.0);
  return texture2D(uScalo, u).rg * 0.36 + (texture2D(uScalo, u + e).rg + texture2D(uScalo, u - e).rg + texture2D(uScalo, u + e * vec2(1.0, -1.0)).rg + texture2D(uScalo, u + e * vec2(-1.0, 1.0)).rg) * 0.16;
#endif
}
float cassa(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float fondi(float a, float b, float k){ float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
// linea larga w: quando diventa pi\xF9 sottile di un pixel sbiadisce invece di sfarfallare
float riga(float d, float w, float f){ return clamp((w * 0.5 - abs(d)) / max(f, 1e-4) + 0.5, 0.0, 1.0) * min(1.0, w / max(f, 1e-4)); }
float caso2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// colore del suolo; n = pendenza dei solchi, duro = asfalto o cemento
vec3 suoloScalo(vec2 p, vec2 f, vec3 foto, float d, out vec2 n, out float duro){
  float l = max(f.x, f.y), e1 = texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * p / 410.0).g, e2 = texture2D(uRumori, p / 31.0).b;
#ifdef LEGGERO
  float e3 = 0.5, e4 = texture2D(uRumori, p.yx / 5.1).b;
#else
  float e3 = texture2D(uRumori, p.yx / 6.3).b, e4 = texture2D(uRumori, mat2(0.6, -0.8, 0.8, 0.6) * p / 1.9).b;
#endif
  n = vec2(0.0); float grana = (0.62 + 0.76 * e2) * (0.70 + 0.60 * e3) * (0.78 + 0.44 * e4), rec = cassa(p, vec2(100.0, -1325.0), vec2(325.0, 1447.0)); vec3 c;
  if (rec < 0.0) { // dentro la recinzione: erba tosata a strisce, chiara e scura secondo il verso della lama
    float s = clamp(sin(p.x * 0.2618) / max(f.x * 0.2618, 0.12), -1.0, 1.0) * smoothstep(9.0, 3.0, f.x);
    c = mix(vec3(0.056, 0.078, 0.028), vec3(0.082, 0.106, 0.040), 0.5 + 0.17 * s * (0.5 + e1)); c = mix(c, vec3(0.150, 0.145, 0.060), smoothstep(0.56, 0.74, e1 * 0.5 + e2 * 0.5) * 0.55) * grana * 1.45;
    n = vec2(s * 0.035, 0.0);
  } else { // fuori: campi veri per misura, ognuno con coltura, verso dei solchi e carraie
    vec2 r = mat2(0.94, 0.34, -0.34, 0.94) * p, k = vec2(190.0, 130.0); float fila = floor(r.y / k.y); r.x += caso2(vec2(fila, 3.0)) * k.x; vec2 id = vec2(floor(r.x / k.x), fila), q = (fract(r / k) - 0.5) * k; float h = caso2(id), h2 = caso2(id + 17.0), bordo = min(k.x * 0.5 - abs(q.x), k.y * 0.5 - abs(q.y));
    c = h < 0.34 ? vec3(0.046, 0.066, 0.025) : h < 0.60 ? vec3(0.068, 0.090, 0.034) : h < 0.80 ? vec3(0.135, 0.120, 0.064) : vec3(0.088, 0.072, 0.050); c *= 0.80 + 0.45 * h2;
    float v = h2 < 0.5 ? q.x : q.y, fv = l * 1.2, so = sin(v * 2.094) * smoothstep(1.6, 0.4, fv), ca = riga(abs(fract(v / 18.0) - 0.5) * 18.0 - 0.9, 0.5, fv);
    c *= (1.0 + 0.10 * so * (0.3 + 1.4 * e2)) * (0.55 + 0.9 * (e1 * 0.5 + e2 * 0.5)) * mix(grana, 1.0, 0.35) * 1.55; c = mix(c, c * vec3(1.35, 1.22, 0.95), smoothstep(0.52, 0.70, texture2D(uRumori, p / 96.0).g) * 0.7);      // chiazze secche e zone pi\xF9 fitte
    c = mix(c, vec3(0.120, 0.098, 0.066), ca * 0.6); n = (h2 < 0.5 ? vec2(0.94, 0.34) : vec2(-0.34, 0.94)) * so * 0.07;
    float siepe = smoothstep(4.0, 1.5, bordo) * step(0.45, caso2(id + 5.0)); c = mix(c, vec3(0.020, 0.036, 0.012) * (0.5 + e3), siepe); c = mix(c, vec3(0.145, 0.122, 0.086) * (0.7 + 0.5 * e3), riga(bordo - 5.5, 2.6, l) * step(0.5, h));
  }
  // asfalto: raccordi con curve larghe, strada di servizio e perimetrale; cemento: piazzale a lastre
  float t = cassa(p, vec2(110.0, -1300.0), vec2(11.5, 1285.0));
  t = fondi(t, cassa(p, vec2(64.0, -27.0), vec2(46.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(112.0, -620.0), vec2(95.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(112.0, -1500.0), vec2(95.0, 12.0)), 40.0); t = fondi(t, cassa(p, vec2(64.0, -2573.0), vec2(46.0, 12.0)), 40.0);
  float banca = min(t - 5.0, cassa(p, vec2(0.0, -1300.0), vec2(30.0, 1315.0))), pia = cassa(p, vec2(262.0, -1050.0), vec2(62.0, 670.0)), str = min(abs(rec + 9.0) - 3.0, cassa(p, vec2(-100.0, -1320.0), vec2(3.2, 1440.0)));
  float kb = clamp(0.5 - banca / l, 0.0, 1.0), kt = clamp(0.5 - t / l, 0.0, 1.0), kp = clamp(0.5 - pia / l, 0.0, 1.0), ks = clamp(0.5 - str / l, 0.0, 1.0) * min(1.0, 6.0 / l); vec3 as = vec3(0.098, 0.097, 0.095) * (0.68 + 0.36 * e1 + 0.28 * e2) * (0.85 + 0.3 * e4);
  c = mix(c, as * 1.25, ks); c = mix(c, as * 0.72, kb); c = mix(c, as, kt);
  vec2 la = abs(fract(p / 7.5) - 0.5) * 7.5; float giunti = riga(3.75 - max(la.x, la.y), 0.14, l); vec3 ce = vec3(0.275, 0.268, 0.250) * (0.74 + 0.34 * e2 + 0.18 * caso2(floor(p / 7.5))) * (0.88 + 0.24 * e4) * (1.0 - 0.5 * giunti);
  ce *= 1.0 - 0.35 * smoothstep(0.55, 0.75, e1); c = mix(c, ce, kp);
  // gialla: assi dei raccordi e ingressi agli stalli; bianca ai bordi della strada
  float gi = riga(p.x - 110.0, 0.45, f.x) * step(abs(p.y + 1300.0), 1285.0); for (int i = 0; i < 4; i++) { float z = i == 0 ? -27.0 : i == 1 ? -620.0 : i == 2 ? -1500.0 : -2573.0; gi = max(gi, riga(p.y - z, 0.45, f.y) * step(24.0, p.x) * step(p.x, i == 0 || i == 3 ? 110.0 : 222.0)); }
  float zs = (fract((p.y + 25.0) / 50.0) - 0.5) * 50.0; gi = max(gi, max(riga(zs, 0.35, f.y) * step(222.0, p.x) * step(p.x, 312.0), riga(p.x - 222.0, 0.45, f.x)) * kp);
  float att = max(riga(p.x - 72.0, 0.6, f.x), riga(p.x - 74.0, 0.6, f.x)) * kt * step(p.x, 90.0); gi = max(gi, att);
  c = mix(c, vec3(0.62, 0.40, 0.05) * (0.75 + 0.4 * e4), gi * max(kt, kp) * 0.9); c = mix(c, vec3(0.5), (riga(t + 0.9, 0.25, l)) * 0.5 * kt * (1.0 - kp));
  duro = max(max(kb, kt), max(kp, ks)); n *= 1.0 - duro; return c;
}`,ei=s=>{let e=Math.sin(s*91.7+4.1)*43758.5453;return e-Math.floor(e)};function cb(){let s=[],e=(a,o,l,c,u=0)=>{a.index&&(a=a.toNonIndexed()),a.deleteAttribute("uv");let h=a.attributes.position.count,f=new Float32Array(h*4);for(let d=0;d<h;d++)f[d*4]=o,f[d*4+1]=l,f[d*4+2]=c,f[d*4+3]=u;return a.setAttribute("aC",new Fe(f,4)),s.push(a),a},t=(a,o,l,c,u,h,f,d,p,v)=>{let m=new Li(c,u,h);return m.translate(a,o+u/2,l),e(m,f,d,p,v)},i=(a,o,l,c,u,h,f,d,p,v,m=12)=>{let g=new oi(u,c,h,m);return g.translate(a,o+h/2,l),e(g,f,d,p,v)};t(360,0,-990,46,15,250,.16,.17,.18,1),t(357,15,-990,62,1.6,262,.5,.49,.46),t(372,16.6,-990,24,4,190,.34,.34,.33);for(let a=0;a<6;a++)t(364+a%2*14,20.6,-900-a*34,5,2.4,8,.3,.31,.32);for(let a=0;a<4;a++){let o=-915-a*50;t(326,4.2,o+8,24,3,3.2,.42,.42,.4),t(316,0,o+8,1.2,4.2,1.2,.2,.2,.2),t(300-a%2*6,0,o-9,7,2.4,2.6,.55,.5,.42),t(292,0,o+12,4,1.8,2,.6,.34,.04)}for(let[a,o]of[[-620,74],[-712,74],[-1310,96],[-1425,96]]){t(372,0,a,64,13,o,.34,.37,.38,2);let l=new oi(o/2,o/2,64,24,1,!1,0,Math.PI);l.rotateZ(Math.PI/2),l.scale(1,.22,1),l.rotateX(0),l.translate(372,13,a),e(l,.4,.42,.42,2),t(339.6,0,a,.6,11,o*.72,.15,.18,.2,2)}i(352,0,-810,4.6,3.6,34,.46,.45,.42),i(352,34,-810,4,8,3,.4,.39,.37),i(352,37,-810,7,8.4,4.2,.03,.05,.06,4),i(352,41.2,-810,9,9,.9,.5,.49,.46),i(352,42,-810,.25,.15,9,.5,.08,.05,0,5),t(366,0,-810,22,8,26,.42,.41,.38,1);for(let a=-430;a>-1700;a-=140)i(326,0,a,.35,.22,24,.3,.3,.3,0,6),t(325,24,a,1,.9,5,.85,.8,.65,3);for(let a of[-55,-590,-650,-1470,-1530,-2545])t(36,.3,a,.4,1.3,3.4,.62,.42,.04),t(36,.3,a+3.2,.4,1.3,2.4,.42,.03,.02);for(let a=-300;a>-2500;a-=300)t(-36,.2,a,.4,1.4,1.6,.03,.03,.03);for(let a=0;a<4;a++)t(-39-a*9,0,-310.5,1.8,.8,1.2,.55,.2,.03);i(-62,0,-420,.16,.1,7,.6,.6,.58,0,5);{let a=new oi(.35,.8,4.2,9);a.rotateZ(1.45),a.translate(-59.8,6.7,-420),e(a,.62,.16,.03)}t(-130,0,-330,6,3.4,5,.5,.46,.38),t(-132,0,-1180,9,4,7,.5,.46,.38),i(-150,0,-1180,1.2,.5,18,.55,.12,.06,0,6);for(let a=0;a<26;a++){let o=ei(a+300);t(402+a%2*7,0,-1085+(a>>1)*3.1*5,4.4,1.5,1.9,...o<.3?[.5,.5,.5]:o<.6?[.06,.07,.09]:o<.8?[.35,.05,.03]:[.16,.2,.24])}let n=(a,o,l,c,u,h,f)=>{let d=s.length,p=[.66,.65,.62];{let v=new Yi(1.95,25,5,14);v.rotateZ(Math.PI/2),v.translate(2,3.6,0),e(v,...p)}{let v=new oi(.5,1.9,8,12);v.rotateZ(Math.PI/2),v.translate(-15.5,4.2,0),e(v,u,h,f)}for(let v of[-1,1]){let m=(_,y,M,w,S,x,E,I,R,U)=>{let O=[_,E,y,_-S,E,y,M-x,I,w,M,I,w],N=[];for(let q of[[0,1,2],[0,2,3]])for(let Z of q)N.push(O[Z*3],O[Z*3+1]+R,O[Z*3+2]);for(let q of[[0,2,1],[0,3,2]])for(let Z of q)N.push(O[Z*3],O[Z*3+1]-R,O[Z*3+2]);let H=new Ue;H.setAttribute("position",new Pe(N,3)),H.computeVertexNormals(),e(H,...U)};m(4,v*1.6,-3,v*16.5,6.5,1.8,2.9,4.2,.22,[.5,.51,.52]),m(-14,v*.6,-17.5,v*6,3.4,1.5,4.8,5.3,.12,[.55,.55,.55]);let g=new oi(1.05,1.2,4.2,12);g.rotateZ(Math.PI/2),g.translate(3,1.9,v*5.6),e(g,u,h,f),t(-1,0,v*3,1,2.2,.6,.05,.05,.05)}{let v=[-12,5.2,0,-18.6,5.2,0,-20.2,12,0,-12,5.2,0,-20.2,12,0,-17.4,12,0],m=new Ue;m.setAttribute("position",new Pe(v,3)),m.computeVertexNormals(),e(m,u,h,f)}t(12.5,0,0,.8,2,.5,.05,.05,.05);for(let v=d;v<s.length;v++)s[v].scale(c,c,c),s[v].rotateY(l),s[v].translate(a,0,o)};n(294,-915,0,1,.03,.14,.3),n(294,-965,0,1,.4,.05,.03),n(296,-1065,0,.94,.05,.22,.12),n(284,-560,.5,1,.45,.26,.03),n(286,-1290,-.35,1.05,.03,.14,.3),n(288,-1440,.1,1,.3,.31,.32);let r=ns(s.map(a=>(a.morphAttributes={},a)));for(let a of s)a.dispose();return r}function ub(){let s=[];for(let[t,i,n,r,a]of[[0,.52,0,.44,1],[.34,.34,.16,.34,1],[-.3,.36,-.24,.35,1]]){let o=new nr(r,a),l=o.attributes.position;o.deleteAttribute("uv");for(let u=0;u<l.count;u++){let h=l.getX(u),f=l.getY(u),d=l.getZ(u),p=1+.26*Math.sin(h*17+f*11+2)*Math.cos(d*19+f*7);l.setXYZ(u,h*p+t,f*p*1.08+i,d*p+n),s.n=1}let c=o.attributes.normal;for(let u=0;u<l.count;u++){let h=new C(l.getX(u)-t,(l.getY(u)-i)*.9+.04,l.getZ(u)-n).normalize();c.setXYZ(u,h.x,h.y,h.z)}s.push(o)}let e=ns(s);for(let t of s)t.dispose();return e}function hb(){let s=[],e=(t,i,n)=>{Math.abs(t)<690&&i<690&&i>-2880&&s.push([t,i,n,ei(s.length+.37)])};for(let t=0;t<30;t++){let i=t%2?-1:1,n=i>0?500+ei(t)*150:-300-ei(t)*320,r=600-t*112-ei(t+50)*60,a=30+ei(t+80)*50,o=40+ei(t+110)*90;for(let l=0,c=9+a*o/300|0;l<c;l++){let u=t*100+l,h=ei(u+.1)*6.283,f=Math.sqrt(ei(u+.3));e(n+Math.cos(h)*f*a,r+Math.sin(h)*f*o,11+ei(u+.6)*9)}}for(let t=0;t<64;t++)e(-246-ei(t)*5,80-t*44-ei(t+9)*16,8+ei(t+3)*6),t%2&&e(446+ei(t)*6,100-t*44-ei(t+5)*16,8+ei(t+7)*7);for(let t=0;t<46;t++)e(-420+t*19+ei(t)*9,-2815-ei(t+2)*55,11+ei(t+4)*8);for(let t=s.length-1;t>0;t--){let i=ei(t+700)*(t+1)|0;[s[t],s[i]]=[s[i],s[t]]}return new Float32Array([].concat(...s))}var Jg="attribute vec4 aT; vec3 albero(vec3 p){ float a = aT.w * 6.2832, c = cos(a), s = sin(a); p.xz = mat2(c, s, -s, c) * p.xz; return p * aT.z * vec3(1.10 + 0.5 * fract(aT.w * 9.1), 0.80 + 0.35 * fract(aT.w * 5.7), 1.2) + vec3(aT.x, -0.8, aT.y); }",sf=class{constructor(e,t,i){this.uOmbra=i,this.gruppo=new ni,this.sole=new C;let n=`#include <tonemapping_fragment>
#include <colorspace_fragment>`;this.edifici=new Be(cb(),new je({uniforms:Mt(Je({},e),{uRumori:t.rumori}),side:Nt,vertexShader:"attribute vec4 aC; varying vec4 vC; varying vec3 vP, vN, vQ; void main(){ vC = aC; vQ = position; vN = normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Bt+`uniform sampler2D uRumori; varying vec4 vC; varying vec3 vP, vN, vQ; void main(){ vec3 amb = mix(vec3(dot(uAmb, vec3(0.333))) * vec3(1.06, 1.0, 0.92), uAmb, 0.35), V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
        vec2 q = abs(N.x) > 0.5 ? vQ.zy : vQ.xy, f = fwidth(q); float s = texture2D(uRumori, q / 9.0).b, lato = step(abs(N.y), 0.5), ve = 0.0; vec3 a = vC.rgb * (0.80 + 0.4 * s);
        if (vC.a > 0.5 && vC.a < 1.5) { vec2 m = abs(fract(q / vec2(3.0, 3.6)) - 0.5) * 2.0; float t = smoothstep(0.90, 0.84, m.x) * smoothstep(0.80, 0.72, m.y); ve = lato * mix(t, 0.62, smoothstep(0.5, 2.0, max(f.x, f.y))) * step(1.0, vQ.y); a = mix(vec3(0.44, 0.43, 0.40), vec3(0.02, 0.028, 0.032), ve); }
        else if (vC.a > 1.5 && vC.a < 2.5) a *= 1.0 - 0.22 * smoothstep(0.2, 0.5, abs(fract((abs(N.x) > 0.5 || N.y > 0.3 ? vQ.z : vQ.x) / 1.1) - 0.5)) * smoothstep(0.9, 0.3, max(f.x, f.y));
        else if (vC.a > 3.5) ve = 1.0;
        float ao = mix(1.0, 0.55 + 0.45 * smoothstep(0.0, 6.0, vQ.y), lato); vec3 c = a * (uColSole * max(dot(N, uSole), 0.0) * 0.3183 + amb * (0.60 + 0.40 * N.y) * ao + uLampo * 0.3);
        if (ve > 0.0) { vec3 R = reflect(V, N); R.y = abs(R.y); c += ve * cieloDir(R) * (0.10 + 0.9 * pow(1.0 - abs(dot(N, V)), 5.0)) * 0.8; }
        if (vC.a > 2.5 && vC.a < 3.5) c += vec3(1.0, 0.86, 0.6) * uAmb.g * 5.0;
        gl_FragColor = vec4(conAria(c, V, d), 1.0);
        ${n} }`})),this.edifici.frustumCulled=!1;let r=ub(),a=new gn,o=hb();a.setAttribute("position",r.attributes.position),a.setAttribute("normal",r.attributes.normal),a.setAttribute("aT",new ai(o,4)),this.quanti=a.instanceCount=o.length/4,this.alberi=new Be(a,new je({uniforms:Mt(Je({},e),{uRumori:t.rumori}),side:Nt,vertexShader:Jg+"varying vec3 vP, vN; varying vec4 vT; void main(){ vec3 q = albero(position); vN = albero(position + normal * 0.1) - q; vT = vec4(q, aT.w); vT.y = position.y; vec4 p = modelMatrix * vec4(q, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Bt+`uniform sampler2D uRumori; varying vec3 vP, vN; varying vec4 vT; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); float n = texture2D(uRumori, (vT.xz + vT.y * vec2(7.0, 11.0)) / 9.0).b, n2 = texture2D(uRumori, (vT.zx + vT.y * vec2(13.0, 9.0)) / 2.6).b, b = abs(dot(N, V));
        if (b < 0.95 * n2 * n2 + 0.05) discard;                      // orlo di foglie, non di palla
        N = normalize(N + vec3(n - 0.5, n2 - 0.5, 0.5 - n) * 1.1); vec3 a = mix(vec3(0.020, 0.040, 0.010), vec3(0.052, 0.076, 0.020), fract(vT.w * 7.3)) * (0.45 + 1.1 * n2); float ao = smoothstep(0.05, 0.85, vT.y) * 0.8 + 0.2;
        vec3 c = a * (uColSole * (max(dot(N, uSole), 0.0) + 0.55 * pow(max(dot(V, uSole), 0.0), 4.0) * (1.0 - b)) * 0.3183 * ao + uAmb * (0.55 + 0.45 * N.y) * ao + uLampo * 0.3);
        gl_FragColor = vec4(conAria(c, V, d), 1.0);
        ${n} }`})),this.alberi.frustumCulled=!1,r.dispose();let l=[[-225,122],[425,122],[425,-2772],[-225,-2772],[-225,122]],c=[],u=[];for(let d=0;d<4;d++){let[p,v]=l[d],[m,g]=l[d+1],_=Math.hypot(m-p,g-v);c.push(p,0,v,m,0,g,m,2.6,g,p,0,v,m,2.6,g,p,2.6,v),u.push(0,0,_,0,_,1,0,0,_,1,0,1)}let h=new Ue;h.setAttribute("position",new Pe(c,3)),h.setAttribute("uv",new Pe(u,2)),this.rete=new Be(h,new je({uniforms:Je({},e),side:Nt,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Bt+`varying vec2 vU; varying vec3 vP; void main(){ vec3 V = vP - cameraPosition; float d = length(V), f = max(fwidth(vU.x), 1e-4), x = abs(fract(vU.x / 3.0) - 0.5) * 3.0, palo = clamp((0.06 - x) / f + 0.5, 0.0, 1.0) * min(1.0, 0.12 / f); vec3 c = vec3(0.16) * (uColSole * 0.10 + uAmb);
        gl_FragColor = vec4(conAria(c, V / d, d), (0.20 + 0.7 * palo) * smoothstep(1500.0, 300.0, d));
        ${n} }`})),this.rete.frustumCulled=!1,this.rete.renderOrder=5,this.gruppo.add(this.edifici,this.alberi,this.rete);let f=(d,p)=>new je({uniforms:{uSole:{value:this.sole},uAmpio:{value:0}},side:Nt,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:_i,blendSrc:Wt,blendDst:Wt,vertexShader:`${d} uniform vec3 uSole; uniform float uAmpio; void main(){ vec3 p = ${p}; if (uAmpio < 0.5) p.xz -= uSole.xz / max(uSole.y, 0.11) * max(p.y, 0.0); gl_Position = vec4(p.x / ${$g.toFixed(1)}, (p.z - ${Qg.toFixed(1)}) / ${Kg.toFixed(1)}, 0.0, 1.0); }`,fragmentShader:"uniform float uAmpio; void main(){ gl_FragColor = vec4(1.0 - uAmpio, uAmpio * 0.6, 0.0, 1.0); }"});this.mO=[f("","position"),f(Jg,"albero(position)")],this.rt=null}livello(e){this.leggero=e==="basso",this.alberi.geometry.instanceCount=Math.round(this.quanti*(this.leggero?.4:1)),this.alberi.geometry.setDrawRange(0,this.leggero?240:1/0),this.rete.visible=!this.leggero}ombre(e,t){if(this.leggero)return;this.sole.copy(t),this.rt||(this.rt=new Pt(1024,2048,{depthBuffer:!1,minFilter:Ai,magFilter:ot,generateMipmaps:!0,anisotropy:4}));let i=new hi,n=new Ni,r=[new Be(this.edifici.geometry,this.mO[0]),new Be(this.alberi.geometry,this.mO[1])];for(let h of r)h.frustumCulled=!1,i.add(h);let a=e.getRenderTarget(),o=e.autoClear,l=e.getClearAlpha(),c=e.getClearColor(new he);e.setRenderTarget(this.rt),e.setClearColor(0,1),e.autoClear=!1,e.clear();for(let h of this.mO)h.uniforms.uAmpio.value=0;e.render(i,n),r[0].visible=!1;for(let h of this.mO)h.uniforms.uAmpio.value=1;e.render(i,n),e.setRenderTarget(a),e.setClearColor(c,l),e.autoClear=o;let u=this.uOmbra.uScalo;u.value!==this.rt.texture&&(u.value.dispose(),u.value=this.rt.texture)}distruggi(){this.rt?this.rt.dispose():this.uOmbra.uScalo.value.dispose();for(let e of[...this.mO,...[this.edifici,this.alberi,this.rete].flatMap(t=>[t.geometry,t.material])])e.dispose()}};var yr=2600,Va=46;function fb(){let s=document.createElement("canvas");s.width=512,s.height=2048;let e=s.getContext("2d"),t=512,i=2048,n=i/yr,r=t/Va;e.fillStyle="#000",e.fillRect(0,0,t,i),e.globalCompositeOperation="lighter";for(let o=0;o<240;o++){let l=Math.random()<.5?-1:1;e.fillStyle="rgba(0,255,0,.10)",e.fillRect(t/2+l*(3.8+(Math.random()-.5)*2.2)*r,i-(200+Math.random()*520)*n,3+Math.random()*7,(30+Math.random()*150)*n)}for(let o=0;o<70;o++)e.fillStyle=`rgba(0,0,255,${.15+Math.random()*.4})`,e.fillRect(Math.random()*t,Math.random()*i,20+Math.random()*120,4+Math.random()*30);e.fillStyle="rgb(240,0,0)",e.fillRect(8,0,9,i),e.fillRect(t-17,0,9,i);for(let o=0;o<12;o++){let l=(o<6?-1:1)*(2.6+o%6*3.1);e.fillRect(t/2+l*r-9,i-46*n,18,36*n)}for(let o=120;o<yr-60;o+=60)e.fillRect(t/2-4.5,i-o*n,9,32*n);for(let o of[-1,1]){e.fillRect(t/2+o*9*r-32,i-345*n,64,45*n);for(let[l,c]of[[190,3],[490,2],[640,1]])for(let u=0;u<c;u++)e.fillRect(t/2+o*(8+u*3)*r-8,i-l*n,16,24*n)}let a=new xs(s);return a.anisotropy=8,a}var Rp=Zg+`
uniform sampler2D uSagoma; uniform mat4 uSagomaM; uniform float uSagomaK, uSagomaR;
// ombra dell'aereo a terra: x = sole coperto (nitida), y = cielo coperto (larga e morbida)
vec2 ombraAereo(vec3 p){
  if (uSagomaK < 0.01) return vec2(0.0);
  vec2 u = (uSagomaM * vec4(p, 1.0)).xy * 0.5 + 0.5; float f = 0.0, e = uSagomaR / 512.0;                // pi\xF9 alto \xE8 l'aereo, pi\xF9 larga la penombra
  if (u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0) f = (texture2D(uSagoma, u + vec2(e, 0.3 * e)).r + texture2D(uSagoma, u - vec2(e, 0.3 * e)).r + texture2D(uSagoma, u + vec2(-0.3 * e, e)).r + texture2D(uSagoma, u + vec2(0.3 * e, -e)).r) * 0.17 + (texture2D(uSagoma, u + e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u - e * vec2(2.0, 1.2)).r + texture2D(uSagoma, u + e * vec2(-1.2, 2.0)).r + texture2D(uSagoma, u + e * vec2(1.2, -2.0)).r) * 0.08;
  vec2 q = p.xz / vec2(4.0, 21.0), r = (p.xz - vec2(0.0, 1.5)) / vec2(17.0, 5.5);
  return vec2(f, max(exp(-dot(q, q) * 1.6), 0.65 * exp(-dot(r, r) * 1.6)) * 0.72) * uSagomaK;
}`,rf=class{constructor(e,t,i){this.gruppo=new ni,this.gruppo.visible=!1,this.x=0,this.z=0;let n=new Zi(Va,yr,1,40);n.rotateX(-Math.PI/2),n.translate(0,0,-yr/2),this.mat=new je({uniforms:Mt(Je(Je({},e),i),{uMappa:{value:fb()},uRumori:t.rumori,uScorri:e.uScorri}),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Bt+Rp+`uniform sampler2D uMappa, uRumori; uniform vec2 uScorri; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 m = vP.xz + uScorri; vec3 s = texture2D(uMappa, vU).rgb;
          float largo = texture2D(uRumori, m / 130.0).b, medio = texture2D(uRumori, m / 17.0).b, gr = mix(texture2D(uRumori, m / 1.9).b, 0.5, smoothstep(25.0, 160.0, d)), scia = texture2D(uRumori, vec2(m.x / 9.0, m.y / 520.0)).b;
          float gomma = s.g * (0.6 + 0.8 * scia), usura = smoothstep(0.30, 0.62, medio * 0.5 + gr * 0.5 + 0.12);
          vec3 a = vec3(0.115, 0.113, 0.110) * (0.62 + 0.45 * largo + 0.35 * medio + 0.4 * (gr - 0.5)); a = mix(a, a * 0.55, s.b * 0.6); a = mix(a, vec3(0.018), clamp(gomma, 0.0, 0.85));
          vec2 gi = abs(fract(m / vec2(7.7, 15.0)) - 0.5); float fug = smoothstep(0.4965, 0.4995, max(gi.x, gi.y)) * smoothstep(220.0, 40.0, d); a *= 1.0 - 0.55 * fug;
          a = mix(a, vec3(0.62, 0.61, 0.57) * (0.75 + 0.3 * medio), s.r * usura * (1.0 - 0.6 * clamp(gomma, 0.0, 1.0)));
          float um = clamp(smoothstep(0.66 - uBagnato * 0.42, 0.92 - uBagnato * 0.62, largo * 0.65 + medio * 0.35) * min(1.0, uBagnato * 2.0), 0.0, 1.0); a *= 1.0 - 0.45 * um;   // velo d'acqua e pozzanghere
          vec2 om = ombraAereo(vP); float sole = max(uSole.y, 0.0) * (1.0 - om.x);
          vec3 N = normalize(vec3((gr - 0.5) * 0.035, 1.0, (medio - 0.5) * 0.03)), H = normalize(uSole - V); float F = 0.03 + 0.55 * pow(1.0 - max(-V.y, 0.0), 5.0);
          vec3 c = a * (uColSole * sole * 0.3183 + uAmb * (1.0 - om.y) + uLampo * 0.3) + F * (0.25 + 0.30 * (1.0 - medio)) * cieloDir(reflect(V, N)) * (1.0 - om.y * 0.7) + uColSole * (1.0 - om.x) * pow(max(dot(N, H), 0.0), 60.0) * 0.045 * (0.4 + F * 4.0);
          if (um > 0.01) { vec2 st = (vec2(gr, medio) - 0.5) * (1.3 - um) ; vec3 Nb = normalize(vec3(st.x * 0.10, 1.0, st.y * 0.10)); float Fb = 0.02 + 0.98 * pow(1.0 - max(-dot(Nb, V), 0.0), 5.0);
            vec4 r = specchio(vP, st * 0.012, 0.0035); c = mix(c, cieloDir(reflect(V, Nb)) * (1.0 - r.a) + r.rgb, um * Fb * 0.72); }
          gl_FragColor = vec4(conAria(c, V, d), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let r=new Be(n,this.mat);r.renderOrder=4,r.frustumCulled=!1,this.gruppo.add(r);let a=[],o=[],l=(u,h,f,d,p,v=1,m=.45)=>{a.push(u,m,h),o.push(f*v,d*v,p*v)};for(let u=0;u<=yr;u+=60)for(let h of[-1,1])l(h*(Va/2+1.5),-u,1,.86,.6);for(let u=30;u<=yr;u+=45)l(0,-u,1,.97,.9,.4,.05);for(let u=-Va/2;u<=Va/2;u+=3)l(u,2,.12,1,.45,1.1),l(u,-yr,1,.08,.05);for(let u=40;u<=900;u+=30)for(let h of u%300===0?[-12,-9,-6,-3,0,3,6,9,12]:[-2,0,2])l(h,u,1,.95,.85,1.3,1);for(let u=0;u<4;u++)l(-Va/2-16-u*9,-310,1,u<2?.95:.08,u<2?.85:.05,2.2,.8);for(let u=-60;u>-2560;u-=50)for(let h of[-1,1])l(110+h*13,u,.1,.28,1,.55);let c=new Ue;c.setAttribute("position",new Fe(new Float32Array(a),3)),c.setAttribute("color",new Fe(new Float32Array(o),3)),this.uL={uForza:{value:3},uAlt:{value:720}},this.luci=new js(c,new je({uniforms:Mt(Je({},this.uL),{uTempo:e.uTempo}),transparent:!0,depthWrite:!1,blending:_i,blendSrc:Wt,blendDst:Wt,vertexShader:`attribute vec3 color; uniform float uAlt, uTempo; varying vec3 vC; void main(){ vec4 v = viewMatrix * modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v;
        float d = -v.z, px = uAlt * projectionMatrix[1][1] * 0.5 / d; gl_PointSize = clamp(px * 0.9, 2.0, uAlt * 0.020); vC = color * clamp(1.0 - d / 7000.0, 0.2, 1.0);
        if (position.z > 30.0) { float q = fract(uTempo * 1.6 + position.z / 900.0); vC *= 0.7 + 2.0 * step(0.94, q); } }`,fragmentShader:`uniform float uForza; varying vec3 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * uForza * (exp(-r * r * 9.0) * 1.3 + 0.06 * max(0.0, 1.0 - r)), 0.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.luci.renderOrder=11,this.luci.frustumCulled=!1,this.gruppo.add(this.luci),this.scalo=new sf(e,t,i),this.gruppo.add(this.scalo.gruppo)}posa(e,t){this.x=e,this.z=t}aggiorna(e,t,i,n,r){this.gruppo.visible&&(this.gruppo.position.set(this.x-t.x,-i+.06,this.z-t.y),this.uL.uAlt.value=r)}distruggi(){this.scalo.distruggi(),this.gruppo.remove(this.scalo.gruppo),this.gruppo.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.uniforms.uMappa&&e.material.uniforms.uMappa.value.dispose(),e.material.dispose())})}},db=(s,e)=>new je({uniforms:Mt(Je({},s),{uRumori:e.rumori}),vertexColors:!0,side:Nt,vertexShader:"varying vec3 vC, vP, vN, vL; void main(){ vC = color; vL = position; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:Bt+`uniform sampler2D uRumori; varying vec3 vC, vP, vN, vL; void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec3 N = normalize(vN); if (dot(N, V) > 0.0) N = -N;
    float l = dot(N, uSole), tr = max(-l, 0.0) * 0.28; vec2 tq = vec2(atan(vL.z, vL.x) * 1.6, vL.y * 0.11); float tr1 = texture2D(uRumori, tq).b, tr2 = texture2D(uRumori, tq * 5.3).b, rete = smoothstep(0.47, 0.5, abs(fract(vL.y * 0.55) - 0.5)); N = normalize(N + vec3(tr1 - 0.5, tr2 - 0.5, 0.5 - tr1) * 0.28); l = dot(N, uSole);   // tela: pieghe, trama, cuciture
    vec3 c = vC * (0.72 + 0.36 * tr1 + 0.20 * tr2) * (1.0 - 0.25 * rete) * (uColSole * (max(l, 0.0) + tr) * 0.3183 + uAmb * (0.62 + 0.38 * N.y) + uLampo * 0.3);
    gl_FragColor = vec4(conAria(c, V, d * 1.5), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});function ev(s,e,t,i,n=6){let r=e*n,a=s.length-1,o=[],l=[],c=[],u=new he;for(let f=0;f<=a;f++)for(let d=0;d<=r;d++){let p=d/r*Math.PI*2,v=d%n/n,m=1+t*(Math.sin(v*Math.PI)-.6),[g,_]=s[f];o.push(Math.cos(p)*g*m,_,Math.sin(p)*g*m),i(u,Math.min(e-1,d/n|0),f/a);let y=v===0?.55:1;l.push(u.r*y,u.g*y,u.b*y)}for(let f=0;f<a;f++)for(let d=0;d<r;d++){let p=f*(r+1)+d;c.push(p,p+r+1,p+1,p+1,p+r+1,p+r+2)}let h=new Ue;return h.setAttribute("position",new Pe(o,3)),h.setAttribute("color",new Pe(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function hc(s,e,t,i){let n=s.attributes.position.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=e,r[a*3+1]=t,r[a*3+2]=i;return s.setAttribute("color",new Fe(r,3)),s.deleteAttribute("uv"),s}function tv(s,e,t,i,n,r,a){let o=new C(s,e,t),l=new C(i,n,r),c=new oi(a,a,o.distanceTo(l),4,1,!0);return c.applyQuaternion(new Gt().setFromUnitVectors(new C(0,1,0),l.clone().sub(o).normalize())),c.translate((s+i)/2,(e+n)/2,(t+r)/2),hc(c,.05,.05,.05)}var af=class{constructor(e,t){this.gruppo=new ni,this.mat=db(e,t),this.t=-1,this.tp=-1,this.v=new C;let i=[];for(let f=0;f<=30;f++){let d=f/30,p=-19+41*d,v=d<.42?2.6+15.4*Math.pow(d/.42,.78):18*Math.sqrt(Math.max(0,1-Math.pow((d-.42)/.58,2.15)));i.push([Math.max(v,.02),p])}let n=ev(i,24,.045,(f,d,p)=>{p>.36&&p<.5?f.setRGB(.55,.4,.1):p>.34&&p<.52?f.setRGB(.55,.05,.03):f.setRGB(...d%3===0?[.62,.58,.47]:[.42,.035,.025])}),r=hc(new Li(3.2,2,2.4),.2,.11,.045);r.translate(0,-28,0);let a=hc(new Li(3.5,.25,2.7),.09,.04,.02);a.translate(0,-27,0);let o=hc(new oi(.3,.4,1,8),.3,.3,.32);o.translate(0,-24,0);let l=[n,r,a,o];for(let f of[-1,1])for(let d of[-1,1])l.push(tv(f*1.5,-27,d*1.1,f*1.8,-19,d*1.8,.05));this.pallone=new Be(ns(l.map(f=>f.toNonIndexed())),this.mat),this.pallone.visible=!1,this.pallone.frustumCulled=!1;let c=[];for(let f=0;f<=10;f++){let d=f/10*1.45;c.push([Math.sin(d)*3.6+.02,Math.cos(d)*2.6])}let u=[ev(c.reverse(),14,.06,(f,d)=>f.setRGB(...d%2?[.7,.67,.58]:[.03,.1,.12]))];for(let f=0;f<10;f++){let d=f/10*6.283;u.push(tv(Math.cos(d)*3.5,.3,Math.sin(d)*3.5,0,-5.2,0,.018))}let h=(f,d,p,v,m,g,_,y=0)=>{f.rotateX(y),f.translate(d,p,v),u.push(hc(f,m,g,_))};h(new Yi(.26,.6,4,10),0,-5.7,0,.03,.12,.15),h(new Pn(.17,10,8),0,-4.95,0,.5,.3,.2);for(let f of[-1,1])h(new Yi(.1,.75,3,8),f*.16,-6.6,.1,.02,.02,.04,.3),h(new Yi(.07,.6,3,8),f*.36,-5.05,0,.03,.12,.15);this.para=new Be(ns(u.map(f=>f.index?f.toNonIndexed():f)),this.mat),this.para.visible=!1,this.para.frustumCulled=!1,this.gruppo.add(this.pallone,this.para)}arriva(){this.t=0,this.lato=0,this.pallone.visible=!0}via(){this.t>=0&&this.t<6.5&&(this.t=6.5)}paracadute(e){this.tp=0,this.para.visible=!0,this.para.position.set(e.x+5,e.y-2,e.z+2),this.v.set(4,-1,2)}aggiorna(e,t,i){if(this.t>=0){this.t+=e;let n=this.t/9,r=n<1?-900+860*(1-Math.pow(1-n,1.7)):-40+(this.t-9)*150;this.lato+=(-Math.sign(i.roll||1)*Math.min(1,Math.abs(i.roll)*3)-this.lato)*Math.min(1,e);let a=(this.lato||.2)*(26+22*Math.min(1,n));this.pallone.position.set(8+a,2+Math.sin(this.t*.5),r),this.pallone.rotation.set(Math.sin(this.t)*.02,this.t*.06,Math.sin(this.t*.7)*.02),r>260&&(this.t=-1,this.pallone.visible=!1)}if(this.tp>=0){this.tp+=e;let n=Math.min(1,this.tp/1.1),r=.06+.94*n*n*(3-2*n);this.para.scale.set(r,.5+.5*r,r),this.v.z+=(16-this.v.z)*Math.min(1,e*.5),this.v.y+=(-3-this.v.y)*e,this.para.position.addScaledVector(this.v,e),this.para.rotation.z=Math.sin(this.tp*1.6)*.16,this.tp>9&&(this.tp=-1,this.para.visible=!1)}}distruggi(){this.pallone.geometry.dispose(),this.para.geometry.dispose(),this.mat.dispose()}};function pb(s,e,t){let i=[],n=[],r=(o,l,c)=>{let u=i.length/3,h=s/2;for(let f=0;f<=s;f++)for(let d=0;d<=s;d++){let p=d-h,v=f-h,m=c===0&&(d===0||f===0||d===s||f===s)?1:0;i.push(p,v,c+m*.5)}for(let f=0;f<s;f++)for(let d=0;d<s;d++){let p=d-h,v=f-h;if(l&&p>=-l&&p<l&&v>=-l&&v<l)continue;let m=u+f*(s+1)+d;n.push(m,m+s+1,m+1,m+1,m+s+1,m+s+2)}};r(e,0,0),r(t,Math.floor(s/2*e/t)-1,1);let a=new Ue;return a.setAttribute("position",new Fe(new Float32Array(i),3)),a.setIndex(i.length/3>65535?new Fe(new Uint32Array(n),1):new Fe(new Uint16Array(n),1)),a}var mb={basso:[72,260,1300],medio:[128,150,750],alto:[176,110,600]},iv=`
  uniform vec2 uScorri, uCelle; uniform float uRilievo, uQuotaT;
  vec2 posGriglia(out float orlo){
    float fuori = step(0.9, position.z); orlo = step(0.25, position.z) * (1.0 - fuori);
    float cella = mix(uCelle.x, uCelle.y, fuori);
    vec2 snap = floor(uScorri / uCelle.y) * uCelle.y;      // le celle restano ferme sul terreno
    return position.xy * cella + snap;
  }`,of=class{constructor(e,t,i,n){this.U=e,this.gruppo=new ni,this.u={uTerraC:{value:pi(70,78,50,255,!0)},uTerraN:{value:pi(128,128,0)},uTerraQ:{value:pi(0,0,0)},uOrig:{value:new K},uVerso:{value:new K(1,0)},uPartenza:{value:new K(.5,.5)},uBase:{value:0},uChiuso:{value:new dt},uMare:{value:new he},uNotte:{value:0},uPista:{value:new dt(0,0,0,0)},uSoloMare:{value:0},uLuccica:{value:0},uCelle:{value:new K},uOmbre:{value:.5},uQuotaT:{value:1500},uFitto:{value:1}};let r=`
      uniform vec2 uOrig, uVerso, uPartenza; uniform vec4 uChiuso; uniform float uBase;
      vec2 carta(vec2 m){ vec2 d = m - uOrig; vec2 u = uPartenza + vec2(uVerso.x * d.x - uVerso.y * d.y, uVerso.y * d.x + uVerso.x * d.y) / 40960.0; u.y += min(uChiuso.w, 0.0) * max(u.x - 1.0, 0.0); u.y = mix(u.y, max(u.y, 0.001), uChiuso.x); u.x = mix(u.x, min(u.x, 0.999), uChiuso.y * smoothstep(uChiuso.w - 0.01, uChiuso.w + 0.10, u.y)); return u; }      // dove il bordo \xE8 mare aperto, il mare continua
      vec2 pendenza(vec2 g, vec2 uv){ g *= 1.0 - 2.0 * mod(floor(uv), 2.0); return vec2(uVerso.x * g.x + uVerso.y * g.y, uVerso.x * g.y - uVerso.y * g.x); }`;this.mat=new je({uniforms:Mt(Je(Je(Je({},e),this.u),n),{uRumori:t.rumori,uOnde:t.onde}),vertexShader:`${iv}${r}
        uniform highp sampler2D uTerraQ; uniform float uSoloMare; uniform vec4 uPista; varying vec3 vP; varying vec2 vM; varying float vPista;
        void main(){
          float orlo; vec2 m = posGriglia(orlo); vM = m; float h = textureLod(uTerraQ, carta(m), 0.0).r * 1000.0 - uBase;
          // attorno alla pista il terreno si spiana a quota zero esatta
          vec2 dp = (m - uPista.xy) / vec2(2600.0, 4600.0); vPista = uPista.z * smoothstep(1.0, 0.55, length(dp));
          float y = mix(max(h, 0.0), 0.0, max(vPista, uSoloMare));
          vec2 r = m - uScorri; vP = vec3(r.x, y - uQuotaT - orlo * 260.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,fragmentShader:Bt+Rp+r+"uniform sampler2D uRumori;"+jg+`
        uniform sampler2D uTerraC, uTerraN, uOnde; uniform float uLuccica, uNotte, uTempo, uOmbre, uSoloMare, uQuotaT, uFitto; uniform vec3 uMare; uniform vec4 uPista;
        varying vec3 vP; varying vec2 vM; varying float vPista;
        float ru(vec2 m, float l){ return texture2D(uRumori, mat2(0.8, 0.6, -0.6, 0.8) * m / l).b - 0.5; }
        void main(){
          vec3 V = vP - cameraPosition; float dist = length(V); V /= dist; vec2 uv = carta(vM), fq = max(fwidth(vM), vec2(1e-3)); if (uChiuso.z > 0.5 && uSoloMare < 0.5 && (uv.y < 0.003 || uv.y < 0.45 && abs(uv.x - 0.5) > 0.497)) discard;      // a nord le Alpi vere, a sud la pianura continua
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
            float duro = 0.0, oSc = 0.0, scalo = smoothstep(0.02, 0.30, vPista) * smoothstep(1.0, 0.72, length((vM - uPista.xy) / vec2(1500.0, 2900.0)));
            if (scalo > 0.0) { // l'aeroporto \xE8 disegnato a grandezza vera, non ingrandito dalla foto
              vec2 nS, q = vec2(vM.x - uPista.x, vM.y - uPista.y - 1100.0), oS = ombraScalo(q); vec3 su = suoloScalo(q, fq, alb, dist, nS, duro); su = mix(su, vec3(0.022, 0.032, 0.012), min(oS.y * 1.4, 0.85) * (1.0 - duro)); oSc = oS.x * 0.88 * scalo;
              float an = pow(max(dot(V, uSole), 0.0), 3.0) * (1.0 - duro); su *= 1.0 + 1.3 * an; alb = mix(alb, su, scalo); N = normalize(mix(N, vec3(-nS.x, 1.0, -nS.y), scalo)); pe *= 1.0 - scalo; duro *= scalo; }
            // il sole basso \xE8 gi\xE0 filtrato dall'aria: il rilievo prende ombre piene sui versanti opposti
            float nl = max(dot(N, uSole), 0.0), proprio = smoothstep(-0.02, 0.10, dot(normalize(vec3(-pe.x, 1.0, -pe.y)), uSole)); vec2 om = ombraAereo(vP);
            col = alb * (uColSole * nl * proprio * ombra * (1.0 - om.x) * (1.0 - oSc) * 0.3183 + mix(uAmb, dot(uAmb, vec3(0.3, 0.5, 0.2)) * vec3(1.0, 1.0, 1.06), 0.55) * (0.62 + 0.45 * N.y) * (1.0 - om.y) * (1.0 - 0.25 * oSc) + uLampo * 0.3);
            if (duro > 0.0) { vec3 Ra = reflect(V, vec3(0.0, 1.0, 0.0)); col += duro * (0.02 + 0.30 * pow(1.0 - max(-V.y, 0.0), 5.0)) * cieloDir(Ra) * 0.55 * (1.0 - om.y * 0.7); }
          }
          if (acqua > 0.0) {
            float lon = clamp(dist / 9000.0, 0.0, 1.0);
            vec2 o1 = texture2D(uOnde, vM / 260.0 + uTempo * vec2(0.010, 0.007)).rg - 0.5, o2 = texture2D(uOnde, vM.yx / 1150.0 - uTempo * vec2(0.003, 0.004)).rg - 0.5;
            vec3 o3 = texture2D(uOnde, vM / 61.0 + uTempo * vec2(-0.02, 0.03)).rgb - 0.5;
            float vento = texture2D(uRumori, vM / 9000.0 + uTempo * 0.0003).g;      // raffiche: chiazze lisce e increspate
            vec2 s = (o1 * mix(0.26, 0.0, smoothstep(0.0, 0.8, lon)) + o2 * mix(0.16, 0.015, smoothstep(5000.0, 22000.0, dist)) + o3.rg * 0.20 * smoothstep(1400.0, 100.0, dist)) * (0.55 + 0.9 * vento);
            // da lontano le onde non si distinguono una a una: resta una trama di creste, raffiche e strisce di vento
            float tr1 = ru(vM, 330.0) * smoothstep(16000.0, 3000.0, dist), tr2 = ru(vM.yx, 118.0) * smoothstep(7000.0, 1200.0, dist), st = texture2D(uRumori, vec2(dot(vM, vec2(0.82, 0.57)) / 900.0, dot(vM, vec2(-0.57, 0.82)) / 9500.0)).b - 0.5; s += vec2(tr1 + tr2, tr2 - tr1) * 0.16;
            float trama = 1.0 + (0.55 * tr1 + 0.5 * tr2 + 0.45 * st * smoothstep(30000.0, 6000.0, dist)) * (0.5 + vento);
            vec3 N = normalize(vec3(s.x, 1.0, s.y)); float nv = max(-dot(N, V), 0.02), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); F *= mix(1.0, 0.72, lon);
            vec3 Rf = reflect(V, N); Rf.y = abs(Rf.y) + 0.03;
            vec3 fondo = mix(alb * vec3(0.55, 1.05, 1.05) + uMare * 0.6, uMare * 3.1416, smoothstep(0.0, 0.85, prof)) * (0.85 + 0.3 * largo);
            vec3 m = fondo * (uColSole * max(uSole.y, 0.0) * ombra * (1.0 - 0.6 * ombraAereo(vP).x) * 0.3183 + uAmb) * (1.0 - 0.5 * ombraAereo(vP).y) * trama;
            vec3 H = normalize(uSole - V); float rug = mix(0.012, 0.085, lon) * (0.6 + 0.8 * vento), nh2 = max(dot(N, H), 0.0), D = rug / (3.1416 * pow(nh2 * nh2 * (rug - 1.0) + 1.0, 2.0));
            #ifdef LEGGERO
            float luSc = 0.7;
            #else
            float luSc = uLuccica > 0.0 ? 0.35 + 1.3 * pow(texture2D(uOnde, vM / 190.0 + uTempo * 0.02).b, 2.0) : 0.0;
            #endif
            vec4 sp = specchio(vP, s * 0.10, 0.004); m = mix(m, cieloDir(normalize(Rf)) * 0.92 * (1.0 - sp.a) + sp.rgb, max(F, sp.a * 0.10)) + uColSole * ombra * (min(D, 30.0) * 0.085 * (0.25 + F) + uLuccica * luSc * exp((nh2 * nh2 - 1.0) / (nh2 * nh2) / 0.045) * 0.16);
            float riva = smoothstep(0.30, 0.0, prof) * smoothstep(0.50, 0.75, acqua) * smoothstep(0.42, 0.68, o3.b + 0.5 + 0.12 * sin(uTempo * 0.7 + largo * 90.0)) * smoothstep(3200.0, 500.0, dist);
            m += (uColSole * 0.10 + uAmb) * 0.55 * (riva * 0.4 + smoothstep(0.34, 0.05, prof) * smoothstep(0.5, 0.8, acqua) * 0.10 + smoothstep(0.30, 0.42, o3.b + o1.x * 0.3) * 0.25 * smoothstep(2500.0, 300.0, dist)) + uLampo * 0.02;
            col = mix(col, m, acqua * (uNotte > 0.5 ? 0.75 : 1.0));
          }
          gl_FragColor = vec4(conAria(col, V, dist), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.terra=new Be(new Ue,this.mat),this.terra.frustumCulled=!1,this.terra.renderOrder=3,this.uN={uRilievo:{value:420},uQuotaT:{value:1500},uCelle:this.u.uCelle,uForza:{value:1}},this.matNubi=new je({uniforms:Mt(Je(Je({},e),this.uN),{uRumori:t.rumori}),transparent:!0,depthWrite:!1,vertexShader:`${iv}
        uniform sampler2D uRumori; varying vec3 vP; varying vec2 vM;
        float alt(vec2 m){ float a = textureLod(uRumori, m / 23000.0, 2.0).g, b = textureLod(uRumori, m / 9000.0 + 0.3, 2.0).g; return a * 0.65 + b * 0.35; }
        void main(){ float orlo; vec2 m = posGriglia(orlo); vM = m; vec2 r = m - uScorri;
          vP = vec3(r.x, (alt(m) - 0.5) * uRilievo * 2.2 - uQuotaT - orlo * 200.0 - dot(r, r) * 7.8e-8, r.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Bt+`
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
        }`}),this.nubi=new Be(this.terra.geometry,this.matNubi),this.nubi.frustumCulled=!1,this.nubi.renderOrder=6,this.nubi.visible=!1,this.uC={uAlpi:{value:pi(0,0,0)}},this.cima=new Be(new Ue,new je({uniforms:Mt(Je(Je(Je({},e),this.u),this.uC),{uRumori:t.rumori}),vertexShader:`uniform highp sampler2D uAlpi; uniform vec2 uScorri; uniform float uQuotaT; ${r} varying vec3 vP; varying vec2 vG; varying float vH;
        void main(){ vG = position.xy; vec2 q = vec2(vG.x * 160000.0 - 90000.0, vG.y * 110000.0 - 85000.0), d = (q / 40960.0 + 0.5 - uPartenza) * 40960.0;
          vec2 m = uOrig + vec2(uVerso.x * d.x + uVerso.y * d.y, uVerso.x * d.y - uVerso.y * d.x), r = m - uScorri; vH = textureLod(uAlpi, vG, 0.0).r * 1000.0;
          // sotto il ritaglio vero la maglia grossa si nasconde
          vec2 b = abs(q) / 20480.0; float dentro = max(1.0 - smoothstep(0.93, 1.0, max(b.x, b.y)), smoothstep(-2600.0, -1900.0, q.y));
          vP = vec3(r.x, vH - uBase - uQuotaT - dot(r, r) * 7.8e-8 - dentro * 900.0, r.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Bt+`uniform sampler2D uAlpi, uRumori; uniform vec2 uVerso; varying vec3 vP; varying vec2 vG; varying float vH;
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
        }`})),this.cima.frustumCulled=!1,this.cima.renderOrder=4,this.cima.visible=!1,this.gruppo.add(this.terra,this.nubi,this.cima),this.livello(i)}livello(e){let t=e==="basso";!!this.mat.defines.LEGGERO!==t&&(t?this.mat.defines.LEGGERO=1:delete this.mat.defines.LEGGERO,this.mat.needsUpdate=!0);let[i,n,r]=mb[e];this.terra.geometry.dispose(),this.terra.geometry=this.nubi.geometry=pb(i,n,r),this.u.uCelle.value.set(n,r)}imposta(e){let t=this.u,i=e.rotta*Math.PI/180;t.uVerso.value.set(Math.cos(i),Math.sin(i)),t.uPartenza.value.set(e.parte[0],e.parte[1]),t.uBase.value=e.base,t.uChiuso.value.fromArray(e.chiuso||[0,0,0,0]),t.uOrig.value.copy(this.U.uScorri.value),t.uMare.value.setRGB(e.mare[0],e.mare[1],e.mare[2],Xi),t.uNotte.value=e.notte?1:0,t.uLuccica.value=e.luccica||0,t.uOmbre.value=e.notte?0:e.nubi.coperta*1.15,this.nubi.visible=!!e.mareNubi,this.uN.uForza.value=e.densaNubi||1,this.uN.uRilievo.value=e.densaNubi?70:420}maglia(e){let t=Math.round(e*.6875),i=new Float32Array((e+1)*(t+1)*3),n=new Uint32Array(e*t*6),r=0;for(let o=0;o<=t;o++)for(let l=0;l<=e;l++)i[r++]=l/e,i[r++]=o/t,i[r++]=0;r=0;for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*(e+1)+l;n[r++]=c,n[r++]=c+e+1,n[r++]=c+1,n[r++]=c+1,n[r++]=c+e+1,n[r++]=c+e+2}this.cima.geometry.dispose();let a=this.cima.geometry=new Ue;a.setAttribute("position",new Fe(i,3)),a.setIndex(new Fe(n,1))}ancora(e,t,i,n,r=0){this.u.uBase.value=r;let a=n*Math.PI/180;this.u.uVerso.value.set(Math.cos(a),Math.sin(a)),this.u.uPartenza.value.set(i[0],i[1]),this.u.uOrig.value.set(e,t)}aggiorna(e,t){this.u.uQuotaT.value=e,this.uN.uQuotaT.value=t}distruggi(){this.terra.geometry.dispose(),this.cima.geometry.dispose(),this.cima.material.dispose(),this.uC.uAlpi.value.dispose(),this.mat.dispose(),this.matNubi.dispose();for(let e of["uTerraC","uTerraN","uTerraQ"])this.u[e].value.dispose()}};var Pp=`
uniform sampler2D uNubi;
// uv nella cella (0..1, v in gi\xF9), L nel sistema del cartellone. Ritorna luce (x) , luce del cielo (y), opacit\xE0 (z)
vec3 seiLuci(vec2 uv, float cella, vec3 L){
  vec2 a = vec2((clamp(uv.x, 0.004, 0.996) + cella) * 0.25, clamp(uv.y, 0.004, 0.996) / 3.0);
  vec3 p = texture2D(uNubi, a).rgb, n = texture2D(uNubi, a + vec2(0.0, 0.3333333)).rgb; p *= p; n *= n;
  float al = texture2D(uNubi, a + vec2(0.0, 0.6666667)).r;
  vec3 w = L * L;
  float luce = w.x * (L.x > 0.0 ? p.x : p.y) + w.y * (L.y > 0.0 ? p.z : n.x) + w.z * (L.z > 0.0 ? n.y : n.z);
  return vec3(luce, p.z * 0.55 + (p.x + p.y + n.y) * 0.12 + n.x * 0.08, al);
}`,Ga=150,gb=12e3,Cp=2e4,fc=4500,lf=1,Xt=()=>(lf=lf*16807%2147483647,lf/2147483647),cf=class{constructor(e,t){let i=new gn;i.setAttribute("position",new Fe(new Float32Array([-1,-.42,0,1,-.42,0,1,1.58,0,-1,1.58,0]),3)),i.setIndex([0,1,2,0,2,3]),this.aPos=new ai(new Float32Array(Ga*4),4).setUsage(On),this.aDat=new ai(new Float32Array(Ga*4),4).setUsage(On),i.setAttribute("aPos",this.aPos),i.setAttribute("aDat",this.aDat),i.instanceCount=0,this.u={uTinta:{value:1}},this.mat=new je({uniforms:Mt(Je(Je({},e),this.u),{uNubi:t.nubi,uRumori:t.rumori}),transparent:!0,depthWrite:!1,vertexShader:`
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
        }`,fragmentShader:Bt+Pp+`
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
        }`}),this.mesh=new Be(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.n=0,this.dati=[];for(let n=0;n<Ga;n++)this.dati.push({x:0,y:0,z:0,s:0,c:0,f:1,a:1,h:1,d:0});this.ord=new Uint16Array(Ga),this.base=1300,this.attraversa=0}semina(e,t){lf=77+e.rotta*13;let i=Math.round((t==="basso"?17:t==="medio"?32:26)*e.nubi.n),n=t==="basso"?1:4;this.n=0,this.u.uTinta.value=e.nubi.tinta;for(let a=0;a<i&&t!=="alto";a++){let o=(700+Xt()*1300)*(e.nubi.misura||1),l=Xt()<.45?0:Xt()<.5?1:2,c=(Xt()*2-1)*gb,u=fc-Xt()*(Cp+fc),h=(Xt()-.5)*260;Math.abs(c)<o+500&&(c=Math.sign(c||1)*(o+500+Xt()*900));for(let f=0;f<n&&this.n<Ga;f++){let d=this.dati[this.n++],p=f===0?1:.38+Xt()*.34;d.x=c+(f?(Xt()*2-1)*o*1.1:0),d.z=u+(f?(Xt()*2-1)*o*.9:0),d.y=h+(f?Xt()*60:0),d.s=o*p,d.c=f?Xt()*3|0:l,d.f=Xt()<.5?-1:1,d.a=1,d.h=.8+Xt()*.45}}let r=e.notte?t==="basso"?4:12:0;for(let a=0;a<r&&this.n<Ga;a++){let o=this.dati[this.n++];o.x=(Xt()<.5?-1:1)*(90+Xt()*420),o.y=(Xt()-.5)*240,o.z=400-Xt()*2600,o.s=50+Xt()*110,o.c=3,o.f=Xt()<.5?-1:1,o.a=.34+Xt()*.25,o.h=.6,o.vicino=1}for(let a=0;a<this.n;a++)this.ord[a]=a,this.dati[a].s>200&&(this.dati[a].vicino=0);this.mesh.geometry.instanceCount=this.n}aggiorna(e,t,i,n){let r=this.dati,a=this.ord,o=this.aPos.array,l=this.aDat.array;for(let c=0;c<this.n;c++){let u=r[c];u.z+=e,u.x-=t,u.vicino?u.z>400&&(u.z-=3e3,u.y=(Xt()-.5)*240):u.z>fc&&(u.z-=Cp+fc);let h=u.vicino?u.y:u.y+this.base-i,f=u.x-n.x,d=h-n.y,p=u.z-n.z;u.d=f*f+d*d+p*p,u.yy=h}for(let c=1;c<this.n;c++){let u=a[c],h=r[u].d,f=c-1;for(;f>=0&&r[a[f]].d<h;)a[f+1]=a[f],f--;a[f+1]=u}for(let c=0;c<this.n;c++){let u=r[a[c]],h=c*4,f=u.vicino?Math.min(1,(2600+u.z)/700,(400-u.z)/150):Math.min(1,(Cp+u.z)/3500,(fc-u.z)/900);o[h]=u.x,o[h+1]=u.yy,o[h+2]=u.z,o[h+3]=u.s,l[h]=u.c,l[h+1]=u.f,l[h+2]=u.a*Math.max(0,f),l[h+3]=u.h}this.aPos.needsUpdate=!0,this.aDat.needsUpdate=!0}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}};var nv=new he,rv=24,Ip=23,Lp=22,vb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xb={5120:127,5121:255,5122:32767,5123:65535,5126:1},sv={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function _b(s){let e=new DataView(s);if(e.getUint32(0,!0)!==1179937895)throw new Error("GLB non valido");let t=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,t))),n=28+t,r=(c,u)=>{let h=i.accessors[c],f=i.bufferViews[h.bufferView],d=sv[h.type],p=vb[h.componentType],v=f.byteStride||d*p.BYTES_PER_ELEMENT,m=n+(f.byteOffset||0)+(h.byteOffset||0),g=v/p.BYTES_PER_ELEMENT,_=new p(s,m,(h.count-1)*g+d);if(!u)return new p(_);let y=new Float32Array(h.count*d),M=h.normalized?1/xb[h.componentType]:1;for(let w=0;w<h.count;w++)for(let S=0;S<d;S++)y[w*d+S]=_[w*g+S]*M;return y},a=[];for(let c of i.nodes){if(c.mesh===void 0)continue;let u=c.translation||[0,0,0],h=c.scale||[1,1,1];for(let f of i.meshes[c.mesh].primitives){let d=new Ue,p=r(f.attributes.POSITION,!0);for(let y=0;y<p.length;y++)p[y]=p[y]*h[y%3]+u[y%3];d.setAttribute("position",new Fe(p,3)),d.setAttribute("normal",new Fe(r(f.attributes.NORMAL,!0),3)),d.setAttribute("uv",new Fe(r(f.attributes.TEXCOORD_0,!0),2));let v=f.attributes.COLOR_0!==void 0?r(f.attributes.COLOR_0,!0):null,m=p.length/3,g=new Float32Array(m),_=v?sv[i.accessors[f.attributes.COLOR_0].type]:0;for(let y=0;y<m;y++)g[y]=v?v[y*_]:1;d.setAttribute("aOmbra",new Fe(g,1)),d.setIndex(new Fe(r(f.indices),1)),a.push({nome:c.name,geo:d,mat:i.materials[f.material].name,extra:c.extras||{}})}}let o=(i.images||[]).map(c=>{let u=i.bufferViews[c.bufferView];return new Blob([new Uint8Array(s,n+(u.byteOffset||0),u.byteLength)],{type:c.mimeType})}),l=(i.images||[]).map(c=>c.name);return{nodi:a,immagini:o,nomi:l}}var uf=`
attribute float aPezzo; attribute float aOmbra; attribute vec3 aGiro; uniform float uVia[${rv}]; uniform float uFless, uFlessAs, uFlap, uTremo; varying float vOmbra; varying vec3 vLoc;
vec3 mossa(vec3 p){
  p += aGiro * uFlap;
  float q = max(abs(p.x) - 2.0, 0.0) / 15.0; p.y += (uFless + sign(p.x) * uFlessAs) * q * q + uTremo * q * q * q * (1.0 + 0.3 * sign(p.x)) - 0.10 * uTremo * max(p.z - 1.0, 0.0) * q * q;   // le punte tremano e torcono
  return p;
}`,hf=class{constructor(e,t){this.U=e,this.gruppo=new ni,this.u={uVia:{value:new Float32Array(rv)},uFless:{value:0},uFlessAs:{value:0},uTremo:{value:0},uFlap:{value:0},uFuliggine:{value:0},uNotteA:{value:0}},this.u.uVia.value[Ip]=1,this.u.uVia.value[Lp]=1,this.pezzi=[],this.volanti=[],this.ventole=[],this.dischi=[],this.giri=[1,1],this.angolo=[0,0],this.motoreSx=new C(-5.65,-2.2,1.2),this.motoreDx=new C(5.65,-2.2,1.2),this.emoji={value:pi(20,20,24)},this.uF={uEmoji:this.emoji,uAcceso:{value:.5},uCabina:{value:new he(1,.8,.55)}},this.materiali={};let i=r=>{let a=r==="fus"?new rr({color:16777215,roughness:1,metalness:1,clearcoat:0,clearcoatRoughness:.07}):new Ss({color:16777215,roughness:1,metalness:1});return a.map=pi(225,224,218,255,!0),a.roughnessMap=a.metalnessMap=pi(255,110,0),a.normalMap=null,a.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u,{uLampo:e.uLampo}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+uf).replace("#include <begin_vertex>","vec3 transformed = mossa(position); vOmbra = aOmbra; vLoc = position;").replace("#include <project_vertex>",`#include <project_vertex>
if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vOmbra; varying vec3 vLoc; uniform float uFuliggine, uNotteA; uniform vec3 uLampo;`).replace("#include <map_fragment>",`#include <map_fragment>
            vec2 fq = (vLoc.xy - vec2(-5.65, -1.3)) * vec2(0.55, 0.45); float ful = uFuliggine * exp(-dot(fq, fq)) * smoothstep(-5.5, 1.0, vLoc.z);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.07, 0.06, 0.055), clamp(ful, 0.0, 0.9));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
            // lamiera vera: i pannelli non sono mai perfettamente piani
            normal = normalize(normal + 0.011 * vec3(sin(vLoc.z * 5.9 + sin(vLoc.y * 3.1) * 1.7), sin(vLoc.y * 6.7 + vLoc.z * 1.3), sin(vLoc.z * 3.7 - vLoc.y * 4.3)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
            roughnessFactor = clamp(roughnessFactor + 0.045 * sin(vLoc.z * 1.9 + vLoc.y * 2.7) * sin(vLoc.z * 0.7 - vLoc.y * 4.1), 0.05, 1.0);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
            #ifdef USE_CLEARCOAT
              material.clearcoat *= (1.0 - metalnessFactor) * (1.0 - smoothstep(0.30, 0.62, roughnessFactor)) * smoothstep(0.35, 0.8, vOmbra);   // niente lucido su metallo nudo, sporco e fuliggine
            #endif`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= vOmbra; reflectedLight.indirectSpecular *= vOmbra * vOmbra; reflectedLight.directDiffuse *= 0.35 + 0.65 * vOmbra; reflectedLight.directSpecular *= mix(0.8, 1.0, metalnessFactor);
            { vec3 sl = reflectedLight.directSpecular; reflectedLight.directSpecular = sl / (1.0 + 0.45 * max(sl.r, max(sl.g, sl.b))); }   // spalla: il riflesso del sole brilla ma non cancella la lamiera
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uLampo * 0.5 * vOmbra;
            reflectedLight.indirectDiffuse += diffuseColor.rgb * uNotteA * vec3(1.0, 0.93, 0.80) * (smoothstep(2.0, 7.0, vLoc.y) * smoothstep(10.0, 17.0, vLoc.z) * 0.55 + 0.16 * smoothstep(3.0, 0.0, abs(vLoc.z + 1.0) - 4.0) * smoothstep(3.5, 1.9, abs(vLoc.x)));`)},a.customProgramCacheKey=()=>"aereo"+r,this.materiali[r]=a,a};i("fus"),i("ali"),this.ombraMat=new bs({depthPacking:Bh}),this.ombraMat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+uf).replace("#include <begin_vertex>","vec3 transformed = mossa(position);").replace("#include <project_vertex>",`#include <project_vertex>
if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`)};let n=r=>new je({uniforms:Je(Je(Je({},e),this.u),this.uF),transparent:!r,depthWrite:r,vertexShader:uf+`varying vec2 vUv; varying vec3 vP, vN, vV;
        void main(){ vec4 w = modelMatrix * vec4(mossa(position), 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vLoc = position; vOmbra = aOmbra;
          vV = transpose(mat3(modelMatrix)) * (cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Bt+(r?`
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
            dentro = mix(dentro, fc * (uAcceso * 2.2 + uAmb * 0.25), f.a * m);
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
        }`});this.matFin=n(!0),this.matVetri=n(!1),this.semplice()}semplice(){let e=[],t=(l,c,u,h,f=0,d=0,p=0)=>(l=(l.index,l),l.rotateX(f),l.rotateY(d),l.rotateZ(p),l.translate(c,u,h),e.push(l),l),i=(l,c,u,h,f,d,p,v)=>{let m=new Li(1,1,1,6,1,4),g=m.attributes.position;for(let _=0;_<g.count;_++){let y=g.getX(_)+.5,M=c+(h-c)*y,w=g.getZ(_)+.5;g.setXYZ(_,l+(u-l)*y,d+(p-d)*y+g.getY(_)*v*M*Math.sin(Math.PI*Math.min(1,w*.9+.1)),f*y+w*M)}return m.computeVertexNormals(),m},n=new Yi(2,27,8,24);t(n,0,0,.5,Math.PI/2);let r=new _s(1.9,9,20);t(r,0,.7,17.5,Math.PI/2);for(let l of[1,-1])e.push(i(1.5*l,6.6,16.8*l,1.5,7.9,-1.2,.3,.12)),e[e.length-1].translate(0,0,-5),e.push(i(.5*l,3.8,6.2*l,1.3,3.6,.9,1.5,.1)),e[e.length-1].translate(0,0,14.6),t(new oi(1.1,.8,4.4,20),5.65*l,-2.2,-4.2,-Math.PI/2);let a=i(0,5.6,6,2,4.6,0,0,.1);t(a,0,1.7,12.5,0,0,Math.PI/2);let o=ns(e.map(l=>{let c=l.toNonIndexed();return c.deleteAttribute("uv"),c.setAttribute("uv",new Fe(new Float32Array(c.attributes.position.count*2),2)),c}));this.completa(o,0),this.corpo=new Be(o,this.materiali.ali),this.gruppo.add(this.corpo),this.pezzi=[]}completa(e,t,i){let n=e.attributes.position.count;e.attributes.aOmbra||e.setAttribute("aOmbra",new Fe(new Float32Array(n).fill(1),1)),e.setAttribute("aPezzo",new Fe(new Float32Array(n).fill(t),1));let r=new Float32Array(n*3);if(i&&i.cerniera){let[a,o]=i.cerniera,l=new C().fromArray(a),c=new C().fromArray(o).sub(l).normalize(),u=new C,h=e.attributes.position;c.x<0&&c.negate();for(let f=0;f<n;f++)u.fromBufferAttribute(h,f).sub(l),u.crossVectors(c,u).toArray(r,f*3)}e.setAttribute("aGiro",new Fe(r,3))}async carica(e,t){let i=await e.scarica("aereo.glb"),n=_b(await i.arrayBuffer());this.immagini=n;let r={fus:[],ali:[]},a=1,o=[];for(let c of n.nodi){if(c.nome==="finestrini"||c.nome==="vetri"){this.completa(c.geo,0);let h=new Be(c.geo,c.nome==="vetri"?this.matVetri:this.matFin);h.castShadow=!0,h.renderOrder=c.nome==="vetri"?9:0,this.gruppo.add(h);continue}if(c.nome.startsWith("ventola")){this.completa(c.geo,0);let h=c.extra.perno,f=new Be(c.geo,this.materiali.ali);c.geo.translate(-h[0],-h[1],-h[2]),f.position.fromArray(h),this.ventole.push(f),this.gruppo.add(f),this.disco(c.geo,h);continue}let u=0;if(c.nome==="carrello")u=Ip;else if(c.nome.startsWith("scivolo"))u=Lp;else if(c.nome.startsWith("pz_")){u=a++,this.completa(c.geo,0);let h=new C().fromArray(c.extra.perno),f=c.geo.clone();f.translate(-h.x,-h.y,-h.z),f.computeBoundingSphere();let d=new Be(f,this.materiali[c.mat]);d.visible=!1,d.frustumCulled=!1,o.push({nome:c.nome.slice(3),id:u,perno:h,mesh:d,raggio:f.boundingSphere.radius,t:-1,v:new C,w:new C,ordine:c.extra.ordine||99})}this.completa(c.geo,u,c.extra),r[c.mat].push(c.geo)}let l=async(c,u,h,f)=>{let d=n.nomi.indexOf(c);if(d<0)return;let p=await uc(n.immagini[d],{srgb:u,ridotta:t,ripeti:!1,aniso:t?4:8});for(let v of f)h[v]=p;h.needsUpdate=!0};this.vesti=async c=>{let{fus:u,ali:h}=this.materiali;await l("fus_colore",!0,u,["map"]),await l("fus_orm",!1,u,["roughnessMap","metalnessMap"]),await l("ali_colore",!0,h,["map"]),await l("ali_orm",!1,h,["roughnessMap","metalnessMap"]),c||(await l("fus_normale",!1,u,["normalMap"]),await l("ali_normale",!1,h,["normalMap"]))},await this.vesti(t),this.gruppo.remove(this.corpo),this.corpo.geometry.dispose(),this.corpo=new ni;for(let c of["fus","ali"]){let u=ns(r[c].map(f=>f)),h=new Be(u,this.materiali[c]);h.castShadow=h.receiveShadow=!0,h.customDepthMaterial=this.ombraMat,this.corpo.add(h),r[c].forEach(f=>f.dispose())}this.gruppo.add(this.corpo),o.sort((c,u)=>c.ordine-u.ordine),this.pezzi=o,this.vero=!0}async svale(e){let t=await fetch(e).then(a=>{if(!a.ok)throw new Error("svale");return a.blob()}),i=await uc(t,{srgb:!0,ripeti:!1}),n=new Zi(.8,.8*734/564);for(let a=0,o=n.attributes.uv;a<o.count;a++)o.setY(a,1-o.getY(a));let r=new Be(n,new Ki({map:i,transparent:!0,alphaTest:.35,side:Nt,toneMapped:!1,depthWrite:!0}));r.position.set(-.5,.66,-14.02),r.rotation.set(.1,Math.PI+.42,-.34,"YXZ"),r.renderOrder=1,r.material.color.setScalar(this.u.uNotteA.value>0?.14:.8),this.capitano=r,this.gruppo.add(r)}facce(e){let t=document.createElement("canvas");t.width=800,t.height=320;let i=t.getContext("2d");i.textAlign="center",i.textBaseline="middle",i.font='118px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';for(let r=0;r<Math.min(10,e.length);r++){let a=e[r],o=r%5*160+80,l=(r/5|0)*160+80;a.stato==="a"?i.fillText(a.e,o,l+10):(i.fillStyle=a.stato==="t"?"#8d8a80":"#6d7f86",i.fillRect(o-78,l-78,156,a.stato==="t"?156:70),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(o-78,l+(a.stato==="t"?66:-16),156,6))}let n=new xs(t);n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=Ai,this.emoji.value.dispose(),this.emoji.value=n}stacca(e){let t=this.pezzi.find(n=>n.t===-1);if(!t)return null;if(this.u.uVia.value[t.id]=1,t.t=e?-2:0,e)return t;t.mesh.parent==null&&this.radice.add(t.mesh),t.mesh.visible=!0,this.gruppo.updateMatrixWorld(),t.mesh.position.copy(t.perno).applyMatrix4(this.gruppo.matrixWorld),t.mesh.quaternion.copy(this.gruppo.quaternion);let i=Math.sign(t.perno.x||Math.random()-.5);return t.v.set(i*(1.5+Math.random()*3),3.5+Math.random()*3,3),t.w.set(3+Math.random()*4,(Math.random()-.5)*5,(Math.random()-.5)*7),t}quantiPersi(){let e=0;for(let t of this.pezzi)t.t!==-1&&e++;return e}ripara(){for(let e of this.pezzi)e.t=-1,e.mesh.visible=!1,this.u.uVia.value[e.id]=0}disco(e,t){e.computeBoundingBox();let i=e.boundingBox,n=Math.min(i.max.x,i.max.y)*.985,r={uGiri:{value:0},uAmb:this.U.uAmb,uTempo:this.U.uTempo},a=new sr(n*.3,n,48,1);a.rotateY(Math.PI);let o=new Be(a,new je({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uGiri, uTempo; uniform vec3 uAmb; varying vec2 vQ; void main(){
        // pale di titanio a regime: sfocate dal giro restano due ventagli di luce fermi e un'ombra delle singole pale
        float a = atan(vQ.y, vQ.x), q = length(vQ) / ${n.toFixed(3)}; float s = pow(abs(cos(a - 1.15 + q * 0.35)), 7.0) + 0.45 * pow(abs(cos(a + 0.55 + q * 0.5)), 14.0), pale = 0.5 + 0.5 * sin(a * 24.0 + q * q * 9.0 + uTempo * 5.0);
        vec3 c = uAmb * (0.045 + 0.30 * s * mix(0.5, 1.0, q)) * (0.86 + 0.14 * pale) * mix(0.45, 1.0, smoothstep(0.30, 0.55, q)) * mix(1.0, 0.55, smoothstep(0.93, 1.0, q)); gl_FragColor = vec4(c, smoothstep(0.12, 0.8, uGiri) * 0.97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.u=r,o.position.set(t[0],t[1],t[2]+i.min.z-.03),o.renderOrder=6,this.dischi.push(o),this.gruppo.add(o)}lucido(e){let t=this.materiali.fus;t.clearcoat=e?1:0,t.needsUpdate=!0}aggiorna(e,t){for(let i=0;i<2;i++){let n=i===0&&!t.motore?.06:t.rpm;this.giri[i]+=(n-this.giri[i])*Math.min(1,e*.9),this.angolo[i]+=this.giri[i]*e*23,this.ventole[i]&&(this.ventole[i].rotation.z=this.angolo[i]),this.dischi[i]&&(this.dischi[i].u.uGiri.value=this.giri[i],this.dischi[i].visible=this.giri[i]>.12)}for(let i of this.pezzi){if(i.t<0)continue;i.t+=e;let n=i.mesh;i.v.z+=(62-i.v.z)*Math.min(1,e*1.1),i.v.y-=9.8*e,n.position.addScaledVector(i.v,e);let r=Math.min(1,i.t*2);n.rotateX(i.w.x*e*r),n.rotateY(i.w.y*e*r),n.rotateZ(i.w.z*e*r),i.t>6&&(i.t=-2,n.visible=!1)}}sagoma(e,t,i){if(this.nero||(this.nero=new je({uniforms:this.u,side:Nt,depthTest:!1,depthWrite:!1,vertexShader:uf+"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(mossa(position), 1.0); if (uVia[int(aPezzo + 0.5)] > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.0); }"}),this.scenaN=new hi,this.scenaN.matrixWorldAutoUpdate=!1,this.nere=[]),!this.nere.length)for(let a of this.corpo.children){let o=new Be(a.geometry,this.nero);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,this.nere.push(o),this.scenaN.add(o)}for(let a of this.nere)a.matrixWorld.copy(this.gruppo.matrixWorld);e.getClearColor(nv);let n=e.getRenderTarget(),r=e.shadowMap.enabled;e.shadowMap.enabled=!1,e.setRenderTarget(t),e.setClearColor(0,1),e.clear(),e.render(this.scenaN,i),e.setRenderTarget(n),e.setClearColor(nv,1),e.shadowMap.enabled=r}carrello(e){this.u.uVia.value[Ip]=e?0:1}scivoli(e){this.u.uVia.value[Lp]=e?0:1}distruggi(){this.gruppo.traverse(e=>{e.geometry&&e.geometry.dispose()});for(let e of this.pezzi)e.mesh.geometry.dispose();for(let e of[...Object.values(this.materiali),this.matFin,this.matVetri,this.ombraMat]){for(let t of["map","normalMap","roughnessMap"])e[t]&&e[t].dispose();e.dispose()}this.capitano&&(this.capitano.material.map.dispose(),this.capitano.material.dispose()),this.emoji.value.dispose()}};var dc=0,lv=1,pc=2,mf=3,yb=4,ff=12,df=class{constructor(e,t,i=260){this.max=i,this.n=0,this.limite=i;let n=a=>new Float32Array(i*a);this.p=n(3),this.v=n(3),this.k=n(6),this.seme=n(1),this.prossima=ff;for(let a=0;a<i;a++)this.k[a*6]=9,this.k[a*6+1]=1,this.seme[a]=Math.random();let r=new gn;r.setAttribute("position",new Fe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.aPos=new ai(n(4),4).setUsage(On),this.aDat=new ai(n(4),4).setUsage(On),this.aCol=new ai(n(3),3).setUsage(On),r.setAttribute("aPos",this.aPos),r.setAttribute("aDat",this.aDat),r.setAttribute("aCol",this.aCol),r.instanceCount=0,this.mat=new je({uniforms:Mt(Je({},e),{uNubi:t.nubi,uRumori:t.rumori,uSuolo:this.uSuolo={value:-1e9}}),transparent:!0,depthWrite:!1,blending:_i,blendSrc:Wt,blendDst:ts,blendSrcAlpha:Wt,blendDstAlpha:ts,vertexShader:`
        attribute vec4 aPos, aDat; attribute vec3 aCol; uniform vec3 uSole; varying vec2 vUv; varying vec3 vL, vC; varying vec4 vD; varying float vVic, vSu; uniform float uSuolo;
        void main(){
          vec3 C = cameraPosition - aPos.xyz; float dist = length(C); C /= max(dist, 0.01);
          vec3 R = normalize(cross(vec3(0.0, 1.0, 0.0), C)), S = cross(C, R); float an = aDat.z * 6.2832 + aDat.x * (aDat.z - 0.5) * 1.6;
          if (aDat.y > 0.5) an = 0.0;
          float c = cos(an), s = sin(an); vec3 R2 = R * c + S * s, S2 = S * c - R * s;
          vec2 al = vec2(1.0);
          if (aDat.y > 0.5 && aDat.y < 1.5) { S2 = vec3(0.0, 0.0, 1.0); R2 = normalize(cross(S2, C)); al = vec2(1.0, 2.9); }   // lingua di fuoco stesa nel vento
          vec3 P = aPos.xyz + (R2 * position.x * al.x + S2 * position.y * al.y) * aPos.w; vSu = (P.y - uSuolo) / (0.3 + aPos.w * 0.55);
          vL = normalize(vec3(dot(uSole, R2), dot(uSole, S2), dot(uSole, C))); vUv = position.xy; vD = aDat; vC = aCol;
          vVic = aDat.y > 2.5 ? 1.0 : smoothstep(0.7, 2.2, dist / aPos.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
          if (aDat.y > 3.5) gl_Position.z -= 0.25 * projectionMatrix[2][3] * 0.0 + 0.0004 * gl_Position.w;
          if (aPos.w < 0.001 || vVic < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:Bt+Pp+`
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
            vec3 k = seiLuci(vec2(vUv.x * 0.5 + 0.5, 0.46 - vUv.y * 0.42), floor(fract(vD.z * 13.7) * 4.0), vL);
            float n = texture2D(uRumori, vUv * 0.13 + vD.z * 5.0).b;
            float tenue = step(0.5, vC.b), n2 = texture2D(uRumori, vUv * 0.31 + vD.z * 3.0 - vec2(0.0, eta * 0.1)).b;      // il vapore chiaro \xE8 velo sfilacciato, il fumo scuro \xE8 corpo pieno
            a = mix(clamp(k.z * 1.25 - eta * eta * 0.5 - n * eta * 0.5, 0.0, 1.0), smoothstep(0.30, 1.05, (1.0 - r * 0.95) * 0.9 + (n * 0.55 + n2 * 0.45 - 0.5) * 1.5) * (0.45 + 0.55 * k.z), tenue) * smoothstep(0.0, 0.05, eta) * (1.0 - eta) * vD.w * vVic * smoothstep(0.0, 1.0, vSu);      // niente taglio netto contro il suolo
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
        }`}),this.mesh=new Be(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}nasci(e,t,i,n,r,a,o,l,c,u,h,f=1,d=1,p=1){let v=this.prossima;this.prossima=v+1>=this.limite?ff:v+1;let m=v*3,g=v*6;this.p[m]=t,this.p[m+1]=i,this.p[m+2]=n,this.v[m]=r,this.v[m+1]=a,this.v[m+2]=o,this.k[g]=0,this.k[g+1]=u,this.k[g+2]=l,this.k[g+3]=c,this.k[g+4]=e,this.k[g+5]=h;let _=this.aCol.array;_[m]=f,_[m+1]=d,_[m+2]=p}luce(e,t,i,n,r,a,o,l,c){let u=e*3,h=e*6,f=this.aCol.array;this.p[u]=t,this.p[u+1]=i,this.p[u+2]=n,this.v[u]=this.v[u+1]=this.v[u+2]=0,this.k[h]=0,this.k[h+1]=1,this.k[h+2]=this.k[h+3]=a>.01?r:0,this.k[h+4]=yb,this.k[h+5]=a,f[u]=o,f[u+1]=l,f[u+2]=c}aggiorna(e,t){this.uSuolo.value=t;let{p:i,v:n,k:r}=this,a=this.aPos.array,o=this.aDat.array;for(let l=0;l<this.max;l++){let c=l*3,u=l*6,h=l*4,f=r[u]/r[u+1];if(l>=this.limite||f>=1){a[h+3]=0;continue}let d=r[u+4];l>=ff&&(r[u]+=e,d===mf?n[c+1]-=9.8*e:d===pc?n[c+1]-=2*e:n[c+1]+=1.2*e,i[c]+=n[c]*e,i[c+1]+=n[c+1]*e,i[c+2]+=n[c+2]*e,i[c+1]<t+.3&&(i[c+1]=t+.3,n[c+1]=Math.abs(n[c+1])*.2)),a[h]=i[c],a[h+1]=i[c+1],a[h+2]=i[c+2],a[h+3]=r[u+2]+(r[u+3]-r[u+2])*Math.sqrt(f),o[h]=f,o[h+1]=d,o[h+2]=this.seme[l],o[h+3]=r[u+5]}this.aPos.needsUpdate=this.aDat.needsUpdate=this.aCol.needsUpdate=!0,this.mesh.geometry.instanceCount=this.limite}svuota(){for(let e=ff;e<this.max;e++)this.k[e*6]=1e6}distruggi(){this.mesh.geometry.dispose(),this.mat.dispose()}},pf=class{constructor(e){let i=new Float32Array(3360);for(let c=0;c<420;c++){let u=Math.random(),h=Math.random(),f=Math.random();for(let d=0;d<2;d++)i.set([u,h,f,d],(c*2+d)*4)}let n=new Ue;n.setAttribute("position",new Fe(new Float32Array(420*6),3)),n.setAttribute("aP",new Fe(i,4)),this.uP={uVel:{value:new C(0,-9,60)},uForza:{value:0}},this.pioggia=new Ii(n,new je({uniforms:Je({uTempo:e.uTempo,uAmb:e.uAmb,uLampo:e.uLampo,uColSole:e.uColSole},this.uP),transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP; uniform float uTempo; uniform vec3 uVel; varying float vA;
        void main(){ vec3 B = vec3(46.0, 30.0, 70.0); vec3 p = mod(aP.xyz * B + uVel * uTempo - cameraPosition, B) - B * 0.5 + cameraPosition;
          p += normalize(uVel) * aP.w * 2.3; vA = (1.0 - aP.w) * smoothstep(1.5, 6.0, distance(p, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 uAmb, uLampo, uColSole; uniform float uForza; varying float vA;
        void main(){ gl_FragColor = vec4(uAmb * 1.5 + uColSole * 0.25 + uLampo * 0.6, vA * 0.34 * uForza);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.pioggia.material.defines={},this.pioggia.frustumCulled=!1,this.pioggia.renderOrder=13,this.pioggia.visible=!1,this.NS=26,this.NR=4;let r=this.NS*2*(1+this.NR),a=[];for(let c=0;c<=this.NR;c++)for(let u=0;u<this.NS-1;u++){let h=(c*this.NS+u)*2;a.push(h,h+1,h+2,h+2,h+1,h+3)}let o=new Ue;o.setAttribute("position",new Fe(new Float32Array(r*3),3).setUsage(On)),o.setIndex(a);let l=new Float32Array(r*2);for(let c=0;c<r;c++)l[c*2]=c%2?1:-1,l[c*2+1]=c<this.NS*2?1:.45*(1-(c>>1)%this.NS/this.NS);o.setAttribute("aL",new Fe(l,2)),this.uS={uA:{value:0}},this.saetta=new Be(o,new je({uniforms:this.uS,transparent:!0,depthWrite:!1,blending:ba,side:Nt,vertexShader:"attribute vec2 aL; varying vec2 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uA; varying vec2 vL; void main(){ float d = abs(vL.x); gl_FragColor = vec4((vec3(1.0) * smoothstep(0.20, 0.06, d) * 1.5 + vec3(0.42, 0.58, 1.0) * pow(1.0 - d, 3.0) * 0.42) * uA * vL.y, 1.0); }"})),this.saetta.frustumCulled=!1,this.saetta.renderOrder=7,this.saetta.visible=!1,this.forza=0,this.t=0,this.attesa=5}colpo(e,t,i){let n=this.saetta.geometry.attributes.position.array,r=Math.atan2(i.x-e.x,i.z-e.z)+(Math.random()<.5?-1:1)*(.16+Math.random()*.34),a=4200+Math.random()*3e3,o=e.x+Math.sin(r)*a,l=e.z+Math.cos(r)*a,c=Math.cos(r),u=-Math.sin(r),h=0,f=(d,p,v,m,g,_)=>{for(let y=0;y<this.NS;y++){let M=y/(this.NS-1),w=_*(1-M*(d?.65:.4)),S=(d*this.NS+y)*6,x=g/this.NS*(.6+Math.random()*.8),E=(Math.random()-.5+m)*g/this.NS*1.5;p+=E,v-=x;let I=Math.hypot(E,x)||1,R=w*x/I,U=w*E/I;if(n[S]=o+c*(p-R),n[S+1]=v-U,n[S+2]=l+u*(p-R),n[S+3]=o+c*(p+R),n[S+4]=v+U,n[S+5]=l+u*(p+R),!d&&y===5+h*4&&h<this.NR){let O=p,N=v;h++,av[h]=O,ov[h]=N}}};f(0,0,1500,0,1500+Math.min(t,1600),34);for(let d=1;d<=this.NR;d++)f(d,av[d],ov[d],(d%2?1:-1)*.45,900,20);this.saetta.geometry.attributes.position.needsUpdate=!0,this.t=0,this.attiva=!0}aggiorna(e,t){if(!this.attiva)return;this.t+=e;let i=this.t,n=i<.06?i/.06:Math.max(0,1-(i-.06)*1.9);t.setRGB(n*.55,n*.66,n*.95,Xi),this.saetta.visible=i<.42,this.uS.uA.value=Math.min(1,n*1.3),i>.6&&(this.attiva=!1,t.setRGB(0,0,0))}distruggi(){for(let e of[this.pioggia,this.saetta])e.geometry.dispose(),e.material.dispose()}},av=[0,0,0,0,0,0],ov=[0,0,0,0,0,0];var gt=(s,e,t,i)=>s.set(e,t,i),sn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),cv={inseguimento:{d:10,attacco:.12,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-15+9*r,8.6-1.6*r,47-4*r),gt(n,1.2,.6,-9),39}},coda:{d:8,attacco:.25,f(s,e,t,i,n){let r=s/e;return gt(i,17-5*r,4.5+2*r,41),gt(n,-1,.6,-6),40}},ala:{d:9,attacco:.9,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-11.2+1.2*r,3.3,15.5-2.5*r),gt(n,-3.6,-.4,-5.5),44}},picchiata:{d:10,attacco:.15,fx:.1,fy:.1,f(s,e,t,i,n){let r=sn(s/e),a=2.55-.5*r;return gt(i,Math.sin(a)*36,30-7*r,-Math.cos(a)*38),gt(n,0,0,-1),40}},frontale:{d:9,attacco:.1,tele:4.2,f(s,e,t,i,n){let r=s/e;return gt(i,-17+9*r,5.5-2.5*r,-50),gt(n,0,.3,0),40}},panorama:{d:12,attacco:.05,tele:1,fx:.2,fy:.16,f(s,e,t,i,n){let r=2.62+.035*s;return gt(i,-Math.sin(r)*64,15-.4*s,-Math.cos(r)*64),gt(n,0,0,-6),38}},seguito:{d:8,attacco:.1,tele:3.4,f(s,e,t,i,n){let r=s/e;return gt(i,-9+20*r,9.5,50),gt(n,0,.8,-2),36}},muso:{d:9,attacco:.8,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-6.6+2.8*r,1.9-.3*r,-25.2),gt(n,-.25,.55,-13.5),30}},finestrini:{d:9,attacco:.9,fx:.3,fy:-.06,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-9.6,1.1,-7.2+2.6*r),gt(n,-1.9,.5,-6.6+2.6*r),42}},davanti:{d:9,attacco:.15,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-31+7*r,7.5-4*r,-40+3*r),gt(n,0,.3,-1.5),37}},fianco:{d:9,attacco:.1,f(s,e,t,i,n){let r=s/e;return gt(i,-56,5.5-3*r,9-12*r),gt(n,0,1,1.5),37}},passaggio:{d:7,attacco:0,f(s,e,t,i,n){let r=s/e,a=-95+205*r;return gt(i,-21,-5.5+3*r,a),gt(n,0,.4,Math.max(-6,Math.min(10,a*.3))),46-10*Math.abs(r*2-1)}},sotto:{d:7,attacco:.2,fx:.2,fy:-.06,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-19,-9.5,-21+7*r),gt(n,0,-.5,0),56}},avaria:{d:9,attacco:.15,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-37+4*r,3.5-2*r,-20+12*r),gt(n,.5,-.2,2.5),42}},vetrina:{d:1e9,attacco:.1,fx:.4,fy:-.5,f(s,e,t,i,n){let r=-2.32+Math.sin(s*.05)*.42;return gt(i,Math.sin(r)*84,9+Math.sin(s*.037)*5,Math.cos(r)*84),gt(n,0,.8,1),36}},motore:{d:6,attacco:.85,fx:.22,fy:-.02,f(s,e,t,i,n){let r=sn(s/e);return gt(i,-15.5+1.5*r,.6,-13.5+2*r),gt(n,-4.6,-1.5,-1.5),50}},avanti:{d:9,attacco:.3,f(s,e,t,i,n){return gt(i,-7,9.5,46),gt(n,-1,1.5,-40),46}},pista:{d:14,attacco:.06,tele:2.05,f(s,e,t,i,n){let r=sn(t.avvicina);return gt(i,-2.5+2*r,12.5-3.5*r,53-7*r),gt(n,0,-2.5+1*r,-70),40}},rullaggio:{d:60,attacco:0,f(s,e,t,i,n){let r=sn(s/9);return gt(i,-25+2*r,-2.7+2.6*r,-33+60*r),gt(n,0,-.1,2-4*r),44}},decolla:{d:60,attacco:0,f(s,e,t,i,n){let r=sn(s/7);return gt(i,-27+3*r,-2.95+1.2*r,-33+64*r),gt(n,0,-.1,-1),44-4*r}},mare:{d:1e9,attacco:0,f(s,e,t,i,n){let r=-2.15+s*.035;return gt(i,Math.sin(r)*37,5.2+Math.sin(s*.2),Math.cos(r)*37-2),gt(n,0,.6,-1),44}}},uv=["panorama","ala","frontale","picchiata","passaggio","seguito","muso","inseguimento","finestrini","davanti","sotto","fianco"],gf=class{constructor(e){this.cam=e,this.t=0,this.i=0,this.nome="davanti",this.p=new C,this.m=new C,this.q=new Gt,this.qi=new Gt,this.sc=0,this.spinta=0,this.fissa=null,this.dopo=null,this.rumore=0,this.su=new C,this.rit=new C,this.quad=0,this.fx=.07,this.fy=.045,this.fov=40,this.larga=1}taglia(e,t){this.fissa&&(e=this.fissa),!(this.nome===e&&!t)&&(this.nome=e,this.t=0,this.cambia=!0,this.stacco=!0)}scossa(e){this.sc=Math.min(1.6,Math.max(this.sc,e))}ok(){this.spinta=1}prossima(){this.i=(this.i+1)%uv.length,this.taglia(uv[this.i],!0)}aggiorna(e,t,i){let n=cv[this.nome];this.t+=e,this.rumore+=e,this.t>n.d&&!this.fissa&&!t.sequenza&&!t.emergenza&&this.prossima();let r=cv[this.nome],a=r.f(Math.min(this.t,r.d),r.d,t,this.p,this.m),o=r.attacco>.5?1.15:r.tele||1.5;this.p.sub(this.m).multiplyScalar(o*.93).add(this.m);let l=2*Math.atan(Math.tan(a*.00872665)/o)*57.29578;this.qi.identity().slerp(i.quaternion,r.attacco);let c=.55+.45*r.attacco;this.p.applyQuaternion(this.qi).addScaledVector(i.position,c),this.m.applyQuaternion(this.qi).addScaledVector(i.position,c),this.larga>1&&this.p.sub(this.m).multiplyScalar(this.larga).add(this.m),this.sc*=Math.exp(-e*2.2),this.spinta*=Math.exp(-e*1.5);let u=this.rumore,h=(this.sc+t.scossa)*(.15+.011*this.p.distanceTo(this.m)),f=this.p.distanceTo(this.m),d=f*.0032*(t.sequenza?1.35:1);this.cambia?this.rit.copy(i.position):this.rit.lerp(i.position,1-Math.exp(-e*2.4)),this.m.addScaledVector(i.position,-.6).addScaledVector(this.rit,.6),this.m.x+=d*(Math.sin(u*2.13)*.9+Math.sin(u*4.71+1.3)*.45+Math.sin(u*9.7+.4)*.16),this.m.y+=d*(Math.sin(u*1.87+2.1)*.8+Math.sin(u*5.33)*.4+Math.sin(u*11.3+2)*.14),this.p.x+=Math.sin(u*.7)*.1+(Math.sin(u*31)+Math.sin(u*47.3))*.13*h,this.p.y+=Math.sin(u*.53+1)*.08+(Math.sin(u*37.1+2)+Math.sin(u*53))*.16*h,this.m.x+=Math.sin(u*29+4)*.1*h,this.m.y+=Math.sin(u*41+1)*.13*h,t.suolo!==null&&this.p.y<t.suolo+1.3&&(this.p.y=t.suolo+1.3);let p=this.cam;p.position.copy(this.p),this.su.set(Math.sin(u*.31)*.006+Math.sin(u*33)*.01*h,1,0).applyQuaternion(this.qi.slerp(i.quaternion,0)),p.up.copy(this.su),p.lookAt(this.m);let v=l*(1-this.spinta*.05)*(t.emergenza==="turbolenza"?1.04:1);(Math.abs(v-p.fov)>.001||this.cambia)&&(p.fov=v,this.cambia=!1,p.updateProjectionMatrix(),p.projectionMatrix.elements[8]-=r.fx===void 0?this.fx:r.fx,p.projectionMatrix.elements[9]-=r.fy===void 0?this.fy:r.fy,p.projectionMatrixInverse.copy(p.projectionMatrix).invert())}};var Mb="varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",vf=class{constructor(e){this.R=e,this.rt=null,this.copia=null,this.w=this.h=0;let t=this.geo=new Ue;t.setAttribute("position",new Fe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.scena=new hi,this.cam=new Ni,this.quadro=new Be(t),this.quadro.frustumCulled=!1,this.scena.add(this.quadro);let i={depthTest:!1,depthWrite:!1,vertexShader:Mb,toneMapped:!1};this.marcia=new je(Mt(Je({},i),{defines:{PASSI:14},uniforms:{uT:{value:null},uZ:{value:null},uS:{value:new K},uEsp:{value:1},uSeme:{value:0}},fragmentShader:`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec2 uS; uniform float uEsp, uSeme;
        void main(){ vec2 d = (uS - vU) * 0.9 / float(PASSI); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uSeme * 5.588, vec2(0.06711056, 0.00583715)))), s = 0.0, p = 1.0; vec2 u = vU + d * j;
          for (int i = 0; i < PASSI; i++) { vec2 q = clamp(u, 0.001, 0.999); float c = step(0.99995, texture2D(uZ, q).r); vec3 t = texture2D(uT, q).rgb * uEsp; s += p * c * smoothstep(0.75, 2.6, dot(t, vec3(0.3, 0.55, 0.15))); p *= 0.94; u += d; }
          gl_FragColor = vec4(vec3(s / float(PASSI) * 1.5), 1.0); }`})),this.somma=new je(Mt(Je({},i),{transparent:!0,blending:_i,blendSrc:Wt,blendDst:_l,uniforms:{uT:{value:null},uP:{value:new K},uC:{value:new he}},fragmentShader:"varying vec2 vU; uniform sampler2D uT; uniform vec2 uP; uniform vec3 uC; void main(){ float a = texture2D(uT, vU).r * 0.4 + 0.15 * (texture2D(uT, vU + uP).r + texture2D(uT, vU - uP).r + texture2D(uT, vU + uP * vec2(1.0, -1.0)).r + texture2D(uT, vU + uP * vec2(-1.0, 1.0)).r); gl_FragColor = vec4(uC * a, 1.0); }"})),this.vetro=new je(Mt(Je({},i),{uniforms:{uT:{value:null},uZ:{value:null},uM:{value:[new dt,new dt]},uMz:{value:new dt},uCalore:{value:0},uTempo:{value:0},uAsp:{value:1.78},uPiani:{value:new K}},fragmentShader:`varying vec2 vU; uniform sampler2D uT, uZ; uniform vec4 uM[2], uMz; uniform float uCalore, uTempo, uAsp; uniform vec2 uPiani;
        void main(){ vec2 sp = vec2(0.0); float a = 0.0;
          if (uCalore > 0.01) { float z = texture2D(uZ, vU).r; z = uPiani.x * uPiani.y / (uPiani.y - z * (uPiani.y - uPiani.x));
            for (int i = 0; i < 2; i++) { vec2 A = uM[i].xy, B = uM[i].zw, k = vec2(uAsp, 1.0), ab = (B - A) * k, p = (vU - A) * k; float q = clamp(dot(p, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0), r = uMz[i] * (0.55 + 1.3 * q), m = smoothstep(r, r * 0.2, length(p - ab * q)) * (1.0 - q * q) * smoothstep(uMz[i + 2] + 14.0, uMz[i + 2] + 30.0, z) * uCalore;
              float n = vU.x * uAsp / uMz[i], w = vU.y / uMz[i]; sp += m * uMz[i] * 0.011 * vec2(sin(w * 9.1 + n * 2.3 - uTempo * 31.0 + 2.1 * sin(n * 3.7 + w * 2.9 - uTempo * 11.0)) + 0.6 * sin(w * 23.7 - n * 5.0 - uTempo * 47.0), sin(n * 7.3 + w * 3.1 - uTempo * 37.0 + 1.9 * sin(w * 4.3 - uTempo * 13.0)) + 0.6 * sin(n * 19.1 + w * 8.0 - uTempo * 53.0)); a = max(a, smoothstep(0.0, 0.05, m)); } }
          if (a < 0.004) discard; gl_FragColor = vec4(texture2D(uT, clamp(vU + sp, 0.002, 0.998)).rgb, 1.0); }`})),this.v=new C}misura(e,t,i){this.w=e,this.h=t,this.marcia.defines.PASSI=i==="alto"?26:14,this.marcia.needsUpdate=!0;let n=Math.max(32,e>>2),r=Math.max(18,t>>2);this.rt?this.rt.setSize(n,r):this.rt=new Pt(n,r,{depthBuffer:!1,minFilter:ot,magFilter:ot}),this.somma.uniforms.uP.value.set(1.2/n,1.2/r),this.copia&&this.copia.dispose(),this.copia=new sa(e,t),this.copia.format=Aa,this.copia.internalFormat="RGB8",this.copia.minFilter=this.copia.magFilter=ot}passa(e,t){this.quadro.material=e,this.R.setRenderTarget(t),this.R.render(this.scena,this.cam)}disegna(e,t,i,{raggi:n,tinta:r,calore:a,motori:o,getto:l}){if(!this.rt||!e||!e.depthTexture)return;let c=this.R,u=c.autoClear;if(c.autoClear=!1,n>.01){let h=this.v.copy(i.uSole.value).multiplyScalar(1e4).add(t.position).project(t),f=h.x*.5+.5,d=h.y*.5+.5,p=Math.max(0,Math.abs(f-.5)-.5,Math.abs(d-.5)-.5),v=n*Math.max(0,1-p*2.2);if(h.z<1&&v>.01){let m=this.marcia.uniforms;m.uT.value=e.texture,m.uZ.value=e.depthTexture,m.uS.value.set(f,d),m.uEsp.value=c.toneMappingExposure,m.uSeme.value=Math.floor(i.uTempo.value*60)%64,this.passa(this.marcia,this.rt),this.somma.uniforms.uT.value=this.rt.texture,this.somma.uniforms.uC.value.copy(r).multiplyScalar(v),this.passa(this.somma,null)}}if(a>.01){let h=this.vetro.uniforms;h.uCalore.value=a,h.uTempo.value=i.uTempo.value%1e3,h.uAsp.value=this.w/this.h,h.uPiani.value.set(t.near,t.far),h.uZ.value=e.depthTexture,h.uT.value=this.copia;for(let f=0;f<2;f++){let d=this.v.copy(o[f]),p=-d.applyMatrix4(t.matrixWorldInverse).z;d.copy(o[f]).project(t),h.uM.value[f].x=d.x*.5+.5,h.uM.value[f].y=d.y*.5+.5,d.copy(o[f]).addScaledVector(l,13).project(t),h.uM.value[f].z=d.x*.5+.5,h.uM.value[f].w=d.y*.5+.5,h.uMz.value.setComponent(f,p>2?1.1*t.projectionMatrix.elements[5]*.5/p:1e-5),h.uMz.value.setComponent(f+2,p)}c.setRenderTarget(null),c.copyFramebufferToTexture(this.copia),this.passa(this.vetro,null)}c.autoClear=u}distruggi(){this.rt&&this.rt.dispose(),this.copia&&this.copia.dispose(),this.geo.dispose();for(let e of[this.marcia,this.somma,this.vetro])e.dispose();this.rt=this.copia=null}};var Sb="varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",xf=class{constructor(e,t,i){this.cine=!!i,this.R=t,this.U=e,this.attivo=!1,this.pronto=!1,this.rt=null,this.k=0,this.w=640,this.h=360,this.fot=0;let n=new Ue;n.setAttribute("position",new Fe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.u={uVuoto:{value:0},uRumore:{value:null},uInv:{value:new Ve},uCam:{value:new C},uScorriN:{value:new C},uBase:{value:1e3},uSpes:{value:1300},uCoperta:{value:.5},uFot:{value:0},uStoria:{value:null},uPrima:{value:new Ve},uPeso:{value:0},uTinta:{value:1},uTerraY:{value:-1500}},this.mat=new je({uniforms:Je(Je({},e),this.u),defines:i?{PASSI:190,LUCI:5,FITTO:.78,GRANA:1}:{PASSI:150,LUCI:4,FITTO:1},depthTest:!1,depthWrite:!1,vertexShader:Sb,fragmentShader:Bt+`
        precision highp sampler3D;
        uniform sampler3D uRumore; uniform sampler2D uStoria; uniform mat4 uInv, uPrima; uniform vec3 uCam, uScorriN; uniform float uVuoto, uBase, uSpes, uCoperta, uFot, uPeso, uTinta, uTerraY; varying vec2 vU;
        float liscia(vec3 p);
        float copre(vec2 m){ float a = liscia(vec3(m / 21000.0, 0.13)), b = liscia(vec3(m.yx / 8300.0, 0.61)); float c = smoothstep(0.62 - uCoperta * 0.50, 1.00 - uCoperta * 0.42, a * 0.6 + b * 0.5); return max(c - 0.20, 0.0) * 1.25; }      // via i batuffoli isolati
        // lettura con passo addolcito: la grana da 64 celle non lascia righe n\xE9 griglie
        float liscia(vec3 p){ p = p * 64.0 - 0.5; vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return texture(uRumore, (i + f + 0.5) / 64.0).r; }
        float rim(float v, float a){ return clamp((v - a) / max(1.0 - a, 0.001), 0.0, 1.0); }
        // forma: la copertura decide anche quanto sale la torre; il rumore scava dai bordi, mai dal cuore
        const mat3 INCLINA = mat3(0.8639, 0.4996, -0.0645, -0.3021, 0.6162, 0.7273, 0.4031, -0.6088, 0.6833);
        float fin2 = 1.0, fin3 = 1.0;      // il dettaglio pi\xF9 piccolo di un pixel si spegne: da lontano farebbe righe e brulichio
        float densita(vec3 p, float fine){
          float h = (p.y - uBase) / uSpes; if (h < 0.0 || h > 1.0) return 0.0; vec3 q = p + uScorriN; vec3 qg = INCLINA * q; h -= 0.10 * texture(uRumore, qg / 1700.0).g; if (h < 0.0) return 0.0; q.x += h * 260.0;
          float c = copre(q.xz) * smoothstep(uVuoto, uVuoto * 2.4 + 1.0, length(p.xz - uCam.xz)); if (c < 0.01) return 0.0;
          float alto = 0.16 + 0.84 * c, y = h / alto; if (y > 1.0) return 0.0;
          float prof = smoothstep(0.0, 0.10, h) * (1.0 - y * y * y) * (0.55 + 0.45 * c);
          /* reticolo del rumore inclinato: allineato all'orizzonte si vedeva a strati */ q = INCLINA * q; vec3 q2 = q; float f = liscia(q2 / 2900.0) * 0.62 + liscia(q2.zxy / 1130.0 + 0.37) * 0.38, cp = clamp(c * 1.7, 0.0, 1.0) * prof;
          float d = rim(f, 1.0 - cp * 0.92) ; if (d <= 0.0) return 0.0;
          if (fine > 0.01) { float w = texture(uRumore, q / 690.0).g * 0.52 + mix(0.5, texture(uRumore, q.yzx / 271.0).g, fin2) * 0.30 + (fin3 > 0.01 ? mix(0.5, texture(uRumore, q.zxy / 103.0).g, fin3) : 0.5) * 0.18; w = mix(w, 1.0 - w, smoothstep(0.10, 0.02, h) * 0.6); d = rim(d, (1.0 - w) * 0.92 * fine * (1.0 - d * 0.75)); }      // cavolfiore in alto, sfilacci alla base
          return min(d * 2.6, 1.0);
        }
        float hg(float c, float g){ float a = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (a * sqrt(a)) * 0.0796; }
        // storia riletta con una cubica: la lettura lineare, ripetuta a ogni fotogramma, sfocava solo nel verso del moto e pettinava le nuvole
        vec4 storia(vec2 u){
          #ifdef GRANA
          vec2 m = vec2(textureSize(uStoria, 0)), x = u * m, c = floor(x - 0.5) + 0.5, f = x - c;
          vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2;
          vec2 a = (c - 1.0) / m, b = (c + w2 / w12) / m, d = (c + 2.0) / m;
          vec4 r = texture2D(uStoria, vec2(b.x, a.y)) * w12.x * w0.y + texture2D(uStoria, vec2(a.x, b.y)) * w0.x * w12.y + texture2D(uStoria, b) * w12.x * w12.y + texture2D(uStoria, vec2(d.x, b.y)) * w3.x * w12.y + texture2D(uStoria, vec2(b.x, d.y)) * w12.x * w3.y;
          r /= w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y; return vec4(max(r.rgb, 0.0), clamp(r.a, 0.0, 1.0));
          #else
          return texture2D(uStoria, u);
          #endif
        }
        void main(){
          vec4 v = uInv * vec4(vU, 1.0, 1.0); vec3 D = normalize(v.xyz / v.w - uCam);
          float yA = (uBase - uCam.y) / D.y, yB = (uBase + uSpes - uCam.y) / D.y; float t0 = max(min(yA, yB), 0.0), t1 = min(max(yA, yB), 26000.0);
          bool dentro = uCam.y > uBase && uCam.y < uBase + uSpes; if (dentro) t0 = 0.0;
          if (D.y < 0.0) t1 = min(t1, (uTerraY - uCam.y) / D.y);
          t0 = max(t0, 90.0); vec3 L = vec3(0.0); float T = 1.0, dist = 0.0, pesoD = 0.0;
          if (t1 > t0) {
            #ifdef GRANA
            vec2 gc = gl_FragCoord.xy + vec2(147.13, 291.7) * mod(uFot, 61.0); vec3 gq = fract(gc.xyx * 0.1031);      // diversa a ogni fotogramma: se resta ferma, la storia che scorre la stira in righe
            gq += dot(gq, gq.yzx + 33.33); float jit = fract((gq.x + gq.y) * gq.z + 0.61803399 * mod(uFot, 64.0));
            #else
            float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + 0.61803399 * mod(uFot, 64.0));
            #endif
            float cs = dot(D, uSole), fase = mix(hg(cs, 0.72), hg(cs, -0.22), 0.55) * 1.0, faseM = mix(hg(cs, 0.35), 0.0796, 0.5);
            float passo = max(clamp((t1 - t0) / 150.0, 20.0, 80.0), t0 * 0.0095) * FITTO, t = t0 + passo * 2.1 * jit;      // lo scarto copre anche il passo lungo del vuoto: coprendone met\xE0 restavano strati paralleli
            vec3 cA = uAmb * 1.05 + uLampo * 1.1, cB = uAmb * 0.42 + uLampo * 0.5;
            for (int i = 0; i < PASSI; i++) {
              if (t > t1 || T < 0.02) break; vec3 p = uCam + D * t; fin2 = smoothstep(16000.0, 5000.0, t); fin3 = smoothstep(5500.0, 1500.0, t); float d = densita(p, smoothstep(26000.0, 9000.0, t));
              if (d > 0.004) {
                float od = 0.0, s = 45.0 + 40.0 * fract(jit * 7.13); vec3 q = p; for (int j = 0; j < LUCI; j++) { q += uSole * s; od += densita(q, j < LUCI / 3 + 1 ? 1.0 : 0.0) * s; s *= LUCI > 4 ? 1.55 : 1.9; }
                float e = od * 0.030, beer = exp(-e), polv = 1.0 - exp(-d * 9.0 - 0.35);
                float sole = (beer * fase * 1.25 + exp(-e * 0.28) * faseM * 1.05 + exp(-e * 0.09) * 0.0796 * 0.26) * mix(polv, 1.0, 0.35) * 1.35;
                float h = clamp((p.y - uBase) / uSpes, 0.0, 1.0); vec3 S = uColSole * sole * uTinta + mix(cB, cA, sqrt(h)) * mix(0.95, 0.42, d);
                float k = exp(-d * 0.030 * passo); S = conAria(S, D, t); L += T * (1.0 - k) * S; dist += T * (1.0 - k) * t; pesoD += T * (1.0 - k); T *= k; t += passo;
              } else t += passo * 2.1;
              passo = max(passo, t * 0.0095 * FITTO);
            }
          }
          float a = min((1.0 - T) / 0.975, 1.0) * smoothstep(23000.0, 11000.0, pesoD > 0.0 ? dist / pesoD : 0.0); L *= a / max(1.0 - T, 1e-3);
          vec4 ora = vec4(L, a); float dd = pesoD > 0.01 ? dist / pesoD : 9000.0;
          vec4 pr = uPrima * vec4(uCam + D * dd, 1.0); vec2 su = pr.xy / pr.w * 0.5 + 0.5; float k = uPeso * step(0.0, pr.w) * step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
          gl_FragColor = mix(ora, storia(su), k);
        }`}),this.scena=new hi;let r=new Be(n,this.mat);r.frustumCulled=!1,this.scena.add(r),this.camera=new Ni,this.uq={uT:{value:null},uPx:{value:new K(1/640,1/360)},uZ:{value:.99}},this.quadro=new Be(n,new je({uniforms:this.uq,transparent:!0,depthWrite:!1,blending:_i,blendSrc:Wt,blendDst:ts,vertexShader:"uniform float uZ; varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, uZ, 1.0); }",fragmentShader:`uniform sampler2D uT; uniform vec2 uPx; varying vec2 vU; void main(){
        vec4 c = texture2D(uT, vU) * 0.20; for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708 + 0.42; vec2 o = vec2(cos(a), sin(a)); c += 0.13 * texture2D(uT, vU + uPx * o) + 0.07 * texture2D(uT, vU + uPx * 2.1 * vec2(o.x - o.y, o.x + o.y) * 0.7071); }
        if (c.a < 0.003) discard; gl_FragColor = vec4(c.rgb / c.a, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`})),this.quadro.frustumCulled=!1,this.quadro.renderOrder=7,this.quadro.visible=!1,this.vp=new Ve,this.scorriP=new C,this.pos=new C}async prepara(e){if(this.pronto)return;let t=await e.scarica("rumore3d.webp"),i=await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let a=r.getImageData(0,0,512,512).data,o=new Uint8Array(4096*64*2);for(let c=0;c<64;c++)for(let u=0;u<64;u++)for(let h=0;h<64;h++){let f=(((c>>3)*64+u)*512+(c&7)*64+h)*4,d=(c*4096+u*64+h)*2;o[d]=a[f],o[d+1]=a[f+1]}let l=new Zn(o,64,64,64);l.format=_n,l.type=yi,l.minFilter=l.magFilter=ot,l.wrapS=l.wrapT=l.wrapR=Rn,l.unpackAlignment=1,l.needsUpdate=!0,this.u.uRumore.value=l,this.pronto=!0,this.attiva(this.attivo),this.misura(this.W||1280,this.H||720),this.attivo&&this.R.compile(this.scena,this.camera)}attiva(e){this.attivo=e,this.quadro.visible=e&&this.pronto,!e&&this.rt?(this.rt.forEach(t=>t.dispose()),this.rt=null):e&&this.pronto&&this.misura(this.W||1280,this.H||720)}misura(e,t){if(this.W=e,this.H=t,!this.attivo||!this.pronto)return;let i=Math.max(32,Math.round(e/(this.cine?1.75:2.1))),n=Math.max(18,Math.round(t/(this.cine?1.75:2.1)));this.rt?this.rt.forEach(r=>r.setSize(i,n)):this.rt=[0,1].map(()=>new Pt(i,n,{type:qt,depthBuffer:!1,minFilter:ot,magFilter:ot})),this.uq.uPx.value.set(1/i,1/n),this.fresco=!0}imposta(e){this.u.uCoperta.value=e.nubi.coperta,this.u.uTinta.value=e.nubi.tinta,this.u.uSpes.value=e.nubi.spes||1300,this.u.uVuoto.value=e.nubi.vuoto||0,this.fresco=!0}taglio(){this.fresco=!0}aggiorna(e,t,i,n,r){if(!this.quadro.visible)return;let a=this.u;a.uBase.value=r-150-i,a.uTerraY.value=-i,a.uScorriN.value.set(n.x,i,n.y)}disegna(e){if(!this.quadro.visible||!this.rt)return;let t=this.u,i=this.R,n=this.rt[this.k],r=this.rt[1-this.k];this.k=1-this.k,t.uInv.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),t.uCam.value.copy(e.position),this.pos.copy(t.uScorriN.value).sub(this.scorriP),t.uPrima.value.copy(this.vp).multiply(bb.makeTranslation(this.pos.x,this.pos.y,this.pos.z)),this.scorriP.copy(t.uScorriN.value),this.visti=this.fresco?0:Math.min(this.visti+1,this.cine?15:14),t.uPeso.value=this.visti/(this.visti+1),t.uStoria.value=n.texture,t.uFot.value=this.fot++,this.fresco=!1;let a=i.getRenderTarget();i.setRenderTarget(r),i.render(this.scena,this.camera),i.setRenderTarget(a),this.uq.uT.value=r.texture,this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let o=e.projectionMatrix.elements;this.uq.uZ.value=(-260*o[10]+o[14])/260}distruggi(){this.rt&&this.rt.forEach(e=>e.dispose()),this.u.uRumore.value&&this.u.uRumore.value.dispose(),this.mat.dispose(),this.quadro.material.dispose(),this.quadro.geometry.dispose()}},bb=new Ve;var ka=48,hv=1400,_f=class{constructor(e,t){let i=new Float32Array((ka+1)*4*3),n=[];for(let a=0;a<2;a++)for(let o=0;o<=ka;o++)for(let l=0;l<2;l++){let c=(a*(ka+1)+o)*2+l;i[c*3]=a?1:-1,i[c*3+1]=l?1:-1,i[c*3+2]=Math.pow(o/ka,2.2)}for(let a=0;a<2;a++)for(let o=0;o<ka;o++){let l=(a*(ka+1)+o)*2;n.push(l,l+1,l+2,l+2,l+1,l+3)}let r=new Ue;r.setAttribute("position",new Fe(i,3)),r.setIndex(n),this.u={uForza:{value:1}},this.mesh=new Be(r,new je({uniforms:Mt(Je(Je({},e),this.u),{uRumori:t.rumori}),transparent:!0,depthWrite:!1,side:Nt,vertexShader:`uniform float uTempo; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = position.z * ${hv}.0; vec3 p = (modelMatrix * vec4(position.x * 4.9, -1.6, 9.0, 1.0)).xyz; p.z += z; p.y += sin(z * 0.011 - uTempo * 0.8) * z * 0.0022;
          float w = 0.55 + 7.5 * (1.0 - exp(-z / 260.0)); vec3 v = normalize(p - cameraPosition), s = normalize(cross(vec3(0.0, 0.0, 1.0), v));
          vS = vec2(z, position.y); vLato = position.x; vP = p + s * position.y * w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:Bt+`uniform float uTempo, uForza; uniform sampler2D uRumori; varying vec3 vP; varying vec2 vS; varying float vLato;
        void main(){ float z = vS.x - uTempo * 90.0, r = texture2D(uRumori, vec2(z / 62.0, vS.y * 0.30 + vLato * 0.3)).b, r2 = texture2D(uRumori, vec2(z / 17.0, vS.y * 0.62 - vLato * 0.2)).b;
          float bordo = smoothstep(1.0, 0.55, abs(vS.y)), e = abs(vS.y) * 1.25 + ((r - 0.5) * 0.9 + (r2 - 0.5) * 0.6) * (0.35 + abs(vS.y)), a = exp(-e * e * 3.2) * bordo * (0.62 + 0.76 * r2) * smoothstep(0.0, 26.0, vS.x) * smoothstep(${hv}.0, 500.0, vS.x) * mix(0.50, 0.20, smoothstep(30.0, 420.0, vS.x)) * uForza;
          vec3 D = vP - cameraPosition; float d = length(D); D /= d; a *= smoothstep(3.0, 14.0, d); if (a < 0.004) discard;
          float cs = max(dot(D, uSole), 0.0); vec3 c = uColSole * (0.16 + 0.9 * pow(cs, 8.0)) * (0.72 + 0.28 * (1.0 - abs(vS.y))) + uAmb * 0.85;
          gl_FragColor = vec4(conAria(c, D, d), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1}distruggi(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Np={basso:{righe:540,ombre:!1,particelle:90},medio:{righe:720,ombre:!0,particelle:190},alto:{righe:1080,ombre:!0,particelle:260}},Dp=["basso","medio","alto"],Mr=[1,.85,.72,.6],yf=class{constructor({scegli:e,cambia:t,scala:i,inVolo:n,troppo:r}){this.inVolo=n||(()=>!1),this.troppo=r||(()=>{}),this.pessimi=0,this.lunghi=0,this.cambia=t,this.suScala=i,this.fps=60,this.auto=e==="auto",this.i=this.auto?0:Math.max(0,Dp.indexOf(e)),this.s=0,this.tetto=2,this.meta=!1,this.n=0,this.t=0,this.lenti=0,this.attesa=800,this.occupato=!1,this.buone=0}scegli(e){this.auto=e==="auto",this.tetto=2,this.meta=!1,this.s=0,this.suScala(1),this.vai(this.auto?0:Math.max(0,Dp.indexOf(e)))}async vai(e){this.occupato=!0,this.i=e;try{await this.cambia(Dp[e])}finally{this.occupato=!1,this.riparti()}}riparti(){this.n=this.t=this.lenti=0,this.attesa=800}crolla(){this.buone=0,this.n=this.t=this.lenti=0;let e=Mr.length-1;this.auto&&this.i>0?(this.tetto=0,this.s=e,this.meta=!1,this.suScala(Mr[e]),this.vai(0)):this.s<e?(this.s=e,this.tetto=0,this.meta=!1,this.suScala(Mr[e]),this.attesa=400):this.auto&&++this.pessimi>=2&&(this.pessimi=0,this.troppo())}misura(e){if(e>350){if(++this.lunghi>=4&&!this.occupato?(this.lunghi=0,this.crolla()):e>1e3&&this.riparti(),e>1e3)return}else this.lunghi=0;if(this.fps+=(1e3/Math.max(e,4)-this.fps)*.06,this.attesa>0){this.attesa-=e;return}if(this.n++,this.t+=e,e>40&&this.lenti++,this.t<1500||this.occupato)return;let t=this.n*1e3/this.t,i=this.lenti/this.n;if(this.n=this.t=this.lenti=0,t<20||t<28&&this.s===Mr.length-1){this.crolla();return}if(this.pessimi=0,t<27.5||i>.25&&!this.meta){this.buone=0,this.auto&&this.i>0?(this.tetto=this.i-1,this.s=0,this.meta=!1,this.suScala(1),this.vai(this.i-1)):this.s<Mr.length-1&&(this.s++,this.meta=!1,this.suScala(Mr[this.s]),this.attesa=400);return}if(!this.meta&&t<50&&t>33){this.meta=!0,this.attesa=400;return}this.auto&&!this.meta&&!this.inVolo()&&t>54&&i<.03&&++this.buone>=(this.i===0?2:4)&&(this.buone=0,this.s>0?(this.s--,this.suScala(Mr[this.s]),this.attesa=400):this.i<this.tetto&&this.vai(this.i+1))}};pt.tonemapping_pars_fragment=pt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 pellicola(vec3 x){ x *= 0.72; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 CustomToneMapping(vec3 color){
  vec3 c = max(color * toneMappingExposure, 0.0); float m = max(c.r, max(c.g, max(c.b, 1e-4)));
  vec3 o = mix(pellicola(c), c / m * pellicola(vec3(m)).x, 0.42); float l = dot(o, vec3(0.2126, 0.7152, 0.0722));
  o = mix(vec3(l), o, 1.10); o *= mix(vec3(0.955, 1.005, 1.045), vec3(1.0), smoothstep(0.02, 0.45, l));
  return clamp(o, 0.0, 1.0);
}`);var Zt=(s,e,t)=>Math.min(t,Math.max(e,s)),Mf=s=>s-Math.floor(s),Eb=[[1900,3200,2300],[1750,2500,2650],[3300,4100,3300],[1900,2900,2450],[1900,3100,2e3]];async function Tb({canvas:s,qualita:e="auto",base:t="assets/volo/",onLivello:i=()=>{},debug:n=null}){let r=s.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!(n&&n.foto)});if(!r)throw new Error("WebGL 2 non disponibile");let a=new lc({canvas:s,context:r,antialias:!0});a.outputColorSpace=$t,a.toneMapping=n&&n.toni?Mi[n.toni]:Ta,a.shadowMap.type=As,a.info.autoReset=!1,a.setClearColor(8952234),n&&n.controlli||(a.debug.checkShaderErrors=!1);let o=new hi,l=new Ht(40,16/9,.5,14e4),c=new tf(t),u={uLut:{value:pi(120,150,190)},uSole:{value:new C(0,1,0)},uSoleH:{value:new K(0,-1)},uColSole:{value:new he(1,1,1)},uAmb:{value:new he(1,1,1)},uNeb:{value:new C},uLampo:{value:new he(0,0,0)},uTempo:{value:0},uScorri:{value:new K}},h={rumori:{value:pi(128,110,128)},onde:{value:pi(128,128,128)},nubi:{value:pi(0,0,0)}},f=new Pt(512,512,{depthBuffer:!1,minFilter:ot,magFilter:ot}),d={uSagoma:{value:f.texture},uSagomaM:{value:new Ve},uSagomaK:{value:0},uSagomaR:{value:1},uSpec:{value:null},uSpecM:{value:new Ve},uSpecK:{value:0},uBagnato:{value:0},uScalo:{value:pi(0,0,0)}},p=new nf(d),v=new jn(-25,25,25,-25,1,400),m=qg(u,h);o.add(m);let g=new of(u,h,"basso",d);o.add(g.gruppo);let _=new cf(u,h);o.add(_.mesh);let y=new hf(u,h);y.radice=o,o.add(y.gruppo);let M=new df(u,h);o.add(M.mesh);let w=new pf(u);o.add(w.pioggia,w.saetta);let S=new rf(u,h,d);o.add(S.gruppo);let x=new af(u,h);o.add(x.gruppo);let E=new _f(u,h);y.gruppo.add(E.mesh);let I=new xf(u,a,n&&n.cine);o.add(I.quadro);let R=new gf(l),U=new Qh(a,!!(n&&n.cine)),O=new vf(a),N=new ur(16777215,1);o.add(N,N.target),N.shadow.mapSize.set(1024,1024);let H=N.shadow.camera;H.left=H.bottom=-24,H.right=H.top=24,H.near=10,H.far=130,N.shadow.bias=-6e-4,N.shadow.normalBias=.05;let q=new lr(16777215,4210752,0);o.add(q);let Z={uA:{value:0},uC:{value:new he(1,1,1)},uTv:{value:0},uRumori:h.rumori,uColSole:u.uColSole,uAmb:u.uAmb},X=new Be(m.geometry,new je({uniforms:Z,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float uA, uTv; uniform vec3 uC, uColSole, uAmb; uniform sampler2D uRumori; varying vec2 vU; void main(){
      // vapore che ci corre incontro: tre strati che si allargano dal punto di fuga
      float n = 0.0, m = 0.0; for (int i = 0; i < 3; i++) { float f = fract(uTv * 0.75 + float(i) / 3.0), p = 1.0 - abs(f * 2.0 - 1.0); vec2 q = (vU * vec2(1.78, 1.0) - vec2(0.15, 0.1)) * mix(0.17, 0.035, f) + float(i) * 0.37; n += p * texture2D(uRumori, q).g; m += p * texture2D(uRumori, q + vec2(0.012, 0.02)).g; }
      n /= 1.5; m /= 1.5; vec3 c = uC * (0.98 + 0.14 * vU.y + 0.42 * (n - 0.45)) + uColSole * 0.05 * clamp((n - m) * 3.0, -0.4, 0.8);
      c = mix(vec3(dot(c, vec3(0.333))), c, 0.45) * 1.5;      // dentro la nuvola \xE8 chiaro e quasi senza colore
      gl_FragColor = vec4(max(c, uAmb * 0.3), smoothstep(0.0, 1.0, uA * 2.1 - 1.1 * (1.0 - smoothstep(0.30, 0.66, n)) * (1.0 - uA)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));X.frustumCulled=!1,X.renderOrder=100,X.visible=!1,o.add(X);let Q=new _r(a),Y=null,te=new hi,ce=new je({side:di,uniforms:Mt(Je({},u),{uTerraCol:{value:new he},uTerraC:g.u.uTerraC,uQui:g.u.uPartenza,uRumori:h.rumori,uCop:{value:.5},uNt:{value:0}}),vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); }",fragmentShader:Bt+`uniform vec3 uTerraCol; uniform vec2 uQui; uniform sampler2D uTerraC, uRumori; uniform float uCop, uNt; varying vec3 vD; void main(){ vec3 d = normalize(vD);
      // nella luce d'ambiente ci sono anche le nuvole e il terreno vero della tratta: i riflessi sulla lamiera diventano credibili
      vec3 c = cieloDir(d); float cs = max(dot(d, uSole), 0.0); c += uColSole * (pow(cs, 60.0) * 0.02 + pow(cs, 900.0) * 1.5);
      if (d.y > 0.0) { vec2 q = d.xz / (d.y + 0.22) * 0.16; float n = texture2D(uRumori, q).g * 0.65 + texture2D(uRumori, q * 3.1).b * 0.35, k = smoothstep(0.70 - uCop * 0.35, 0.84 - uCop * 0.25, n) * smoothstep(0.0, 0.10, d.y) * (1.0 - 0.5 * d.y); c = mix(c, uColSole * (0.10 + 0.16 * smoothstep(0.5, 0.8, n) + 0.25 * pow(cs, 6.0)) + uAmb * 0.8, k * 0.85); }
      vec3 ter = uTerraCol; if (uNt < 0.5 && d.y < -0.02) { vec3 t = textureLod(uTerraC, uQui + d.xz / -d.y * 0.075, 3.5).rgb; ter = t * (uColSole * max(uSole.y, 0.05) * 0.3183 + uAmb); }
      c = mix(c, mix(cieloDir(vec3(d.x, 0.02, d.z)), ter, smoothstep(0.0, 0.5, -d.y)), smoothstep(0.03, -0.03, d.y)); gl_FragColor = vec4(c, 1.0); }`}),be=new Be(new Pn(10,24,16),ce);te.add(be);let G={fase:"lobby",quota:.7,danno:0,motore:!0,emergenza:null,allinea:0,avvicina:0,rollio:0,rpm:1,scossa:0,sequenza:null,suolo:null,t:0,seqT:0},A={q:.7,danno:0,roll:0,rollV:0,pitch:0,alt:1500,allinea:0,avv:0,salita:0,spinta:0,emT:0,emPrima:null,vel:190,pz:0,fumoR:0,fuocoR:0,lampT:4,veloT:-1,veloDur:1,veloFa:null,passaT:14,distPista:0,ruote:!1},re=-1,Re=0,Ge=null,le=!0,qe=!0,bt=!1,Xe=0,ct=0,et="basso",ne=1,xe=0,fe=0,Le=!1,Me=!1,rt=new Hi(0,0,0,"YXZ"),Ye=new C,at=new C,xt=new he,ze={},F={bari:[.13,.12,.08],foggia:[.16,.13,.08],gransasso:[.1,.1,.07],romagna:[.02,.018,.015],milano:[.08,.1,.06]},Et={c:""};function ft(B){let ee=nn[B];re=B,Object.assign(ze,ee);let _e=Wg(ee);Ge&&Ge.lut.dispose(),Ge=_e,u.uLut.value=_e.lut,u.uSole.value.copy(_e.sole),u.uSoleH.value.set(_e.sole.x,_e.sole.z).normalize(),ee.notte&&(_e.coloreSole.r*=.56,_e.coloreSole.g*=.74,_e.coloreSole.b*=1.12),u.uColSole.value.copy(_e.coloreSole),u.uAmb.value.copy(_e.ambiente),u.uNeb.value.fromArray(ee.neb),a.toneMappingExposure=ee.esposizione,U.tinta(ee.tinta),N.color.copy(_e.coloreSole),N.intensity=1;let De=F[ee.terra];xt.setRGB(De[0],De[1],De[2],Xi);let Ke=Math.max(_e.sole.y,.05);ce.uniforms.uTerraCol.value.setRGB(De[0]*(_e.coloreSole.r*Ke/Math.PI+_e.ambiente.r),De[1]*(_e.coloreSole.g*Ke/Math.PI+_e.ambiente.g),De[2]*(_e.coloreSole.b*Ke/Math.PI+_e.ambiente.b),Xi),q.color.copy(_e.ambiente),ee.sole[0]<12&&(q.color.r*=.74,q.color.g*=.95,q.color.b*=1.14),q.groundColor.copy(ce.uniforms.uTerraCol.value),q.intensity=Math.PI*(ee.notte?.24:.45),m.material.uniforms.uCirri.value=ee.cirri,Z.uC.value.copy(_e.ambiente).multiplyScalar(.9).lerp(ie.copy(_e.coloreSole).multiplyScalar(.1),.5),g.imposta(ee),g.cima.visible=!!(ee.cime&&g.alpiPronte),_.semina(ee,et),I.imposta(ee),A.nebbia=ee.nebbia||0,w.pioggia.visible=!!ee.pioggia,y.u.uNotteA.value=ee.notte?.16:0,y.capitano&&y.capitano.material.color.setScalar(ee.notte?.14:.8),y.uF.uAcceso.value=(ee.notte?1.9:.2)/ee.esposizione,y.uF.uCabina.value.setRGB(1,.72,.4).multiplyScalar(ee.notte?2.4:1),Et.c!==Tt(B)&&k(B),ce.uniforms.uCop.value=ee.mareNubi>1e3?.15:ee.nubi.coperta,ce.uniforms.uNt.value=ee.notte?1:0,d.uBagnato.value=ee.bagnato||0,se()}let Tt=B=>nn[B].terra+(de()?"_p":""),ue=null,Ut=null,$e=()=>Ut||(Ut=c.quota("alpi_q.webp",-60,5e3).then(B=>{if(!le)return B.dispose();g.maglia(de()?160:320);let ee=g.uC.uAlpi.value;g.uC.uAlpi.value=B,ee.dispose(),g.alpiPronte=!0,g.cima.visible=!!ze.cime}).catch(B=>{Ut=null,console.warn("scena: mancano le Alpi,",B.message)}));function tt(B){let ee=nn[B],_e=Tt(B);if(ue&&ue.nome===_e)return ue.p;let De={value:null},Ke={value:null},ht={value:null},b={ripeti:"specchio"},L=Promise.all([c.in(De,`sat_${_e}.webp`,Mt(Je({},b),{srgb:!ee.notte,aniso:de()?4:12})),c.in(Ke,`sat_${ee.terra}_n.webp`,Mt(Je({},b),{ridotta:de(),aniso:4})),c.quota(`sat_${ee.terra}_q.webp`,-60,5e3).then(z=>{ht.value=z}).catch(z=>console.warn("scena: manca la quota,",z.message)),ee.cime&&$e()]).then(()=>{let z={c:De,n:Ke,q:ht};return ue&&ue.nome===_e&&(ue.dati=z),z});return ue={nome:_e,p:L,dati:null},L}let P=B=>{let ee=F[nn[B].terra].map(_e=>Math.round(255*Math.pow(_e,.4545)));return{c:{value:pi(ee[0],ee[1],ee[2],255,!nn[B].notte)},n:{value:pi(128,128,0)},q:{value:pi(0,0,0)}}};function T(B,ee){let _e=P(ee),De=B&&B.c.value&&B.q.value;for(let[Ke,ht]of[["uTerraC","c"],["uTerraN","n"],["uTerraQ","q"]]){let b=De&&B[ht].value||_e[ht].value;b!==_e[ht].value&&_e[ht].value.dispose();let L=g.u[Ke].value;L!==b&&(g.u[Ke].value=b,L&&L.dispose())}return Et.vista=De?nn[ee].terra:"neutra",De}async function k(B){let ee=Tt(B),_e=Et.terra;Et.c=ee,Et.terra=nn[B].terra;let De=tt(B);ue.dati?T(ue.dati,B):_e&&_e!==Et.terra&&T(null,B);let Ke=await De;if(!le){for(let b of[Ke.c,Ke.n,Ke.q])b.value&&b.value.dispose();return}if(re!==B||Et.c!==ee)return;T(Ke,B)||(ue=null,setTimeout(()=>{le&&re===B&&k(B)},12e3)),g.u.uFitto.value=de()?0:1,se();let ht=(B+1)%5;for(let b of[`sat_${Tt(ht)}.webp`,`sat_${nn[ht].terra}_n.webp`,`sat_${nn[ht].terra}_q.webp`,...nn[ht].cime?["alpi_q.webp"]:[]])c.scarica(b).catch(()=>{})}function se(){let B=Y;Y=Q.fromScene(te,0,.1,50),o.environment=Y.texture,B&&B.dispose()}let ie=new he,de=()=>et==="basso";function ge(B,ee,_e=1){if(A.veloFa){let De=A.veloFa;A.veloFa=null,De()}A.veloT=0,A.veloDur=B*1.7,A.veloFa=ee||null,A.veloMax=_e}function $(B){et=B;let ee=Np[B];y.materiali.fus&&y.lucido(B!=="basso");let _e=n&&n.cine?4096:B==="alto"?2048:1024;N.shadow.mapSize.x!==_e&&(N.shadow.mapSize.set(_e,_e),N.shadow.map&&(N.shadow.map.dispose(),N.shadow.map=null)),N.shadow.radius=B==="alto"?2.6:1.8,N.castShadow=ee.ombre,a.shadowMap.enabled=ee.ombre,g.livello(B),S.scalo.livello(B),M.limite=ee.particelle,I.attiva(B==="alto"),re>=0&&_.semina(nn[re],B),R.larga=1,J()}async function j(B){B==="basso"||Et.pieno||(Et.pieno=!0,et=B,await k(re),y.vesti&&await y.vesti(!1).catch(()=>{}))}let ye=r.getExtension("KHR_parallel_shader_compile"),Oe=()=>ye?a.compileAsync(o,l):Promise.resolve(a.compile(o,l)),D=new yf({scegli:e,async cambia(B){if(B!=="basso"&&(await j(B),B==="alto"&&await I.prepara(c)),!!le){$(B);try{await Oe()}catch(ee){}i(B)}},scala(B){ne=B,J()},inVolo:()=>G.fase==="volo"||G.fase==="atterraggio",troppo(){i("lento")}});function J(){let B=s.clientWidth||s.width||1280,ee=s.clientHeight||s.height||720,_e=n&&n.cine?{righe:1440}:Np[et],De=Math.min(window.devicePixelRatio||1,2),Ke=Math.min(De,_e.righe/ee,_e.righe*16/9/B*1.1)*ne,ht=Math.max(64,Math.round(B*Ke)),b=Math.max(36,Math.round(ee*Ke));ht===xe&&b===fe||(xe=ht,fe=b,a.setPixelRatio(1),a.setSize(ht,b,!1),l.aspect=B/ee,R.larga=Math.max(1,1.45/l.aspect),R.cambia=!0,I.misura(ht,b),et!=="basso"&&(U.misura(ht,b,et),O.misura(ht,b,et)),p.misura(ht,b,et==="alto"?.5:et==="medio"?.3:0))}let oe=["ala","motore","coda","inseguimento"];function pe(B){if(!(bt||!le))if(B==="ok")A.spinta=Math.min(1.4,A.spinta+1),R.ok();else if(B==="errore")R.scossa(.55),A.spinta=Math.max(-1,A.spinta-.7),A.rollV+=(Math.random()-.5)*.5;else if(B==="pezzo"){let ee=y.stacca();if(R.scossa(1.1),A.rollV+=(Math.random()<.5?-1:1)*.55,ee){let _e=ee.mesh.position;for(let De=0;De<12;De++)M.nasci(mf,_e.x,_e.y,_e.z,(Math.random()-.5)*9,2+Math.random()*7,18+Math.random()*30,.1,.03,.5+Math.random()*.6,1);for(let De=0;De<5;De++)M.nasci(dc,_e.x,_e.y,_e.z,(Math.random()-.5)*3,Math.random()*2,25+Math.random()*20,.5,3.5,.9,.5,.35,.33,.31);!G.sequenza&&!G.emergenza&&R.taglia(ee.perno.z>8?"coda":ee.perno.x<-1?ee.perno.z<-6?"davanti":"ala":"inseguimento",!0)}}else B==="fulmine"?(re===3||ze.pioggia,w.colpo(l.position,A.alt,R.m),R.scossa(.3)):B==="salto"?(x.paracadute(y.gruppo.position),G.sequenza||R.taglia("coda",!0)):B==="decollo"?(A.veloT=-1,Z.uA.value=0,X.visible=!1,A.veloFa=null,re!==Re&&ft(Re),me("decollo")):B==="atterrato"?(A.fuori=0,me("atterrato")):B==="fuoripista"?(A.fuori=G.allinea<0?-1:1,me("atterrato")):B==="schianto"&&ge(1.1,()=>me("schianto"))}function me(B){if(G.sequenza=B,G.seqT=0,Me=B==="schianto",M.svuota(),y.carrello(B==="decollo"||B==="atterraggio"||B==="atterrato"),y.scivoli(B==="schianto"),g.u.uSoloMare.value=Me?1:0,A.rollV=0,B==="decollo"||B==="atterraggio"){S.posa(u.uScorri.value.x,u.uScorri.value.y-2600),S.gruppo.visible=!0,g.u.uPista.value.set(S.x,S.z-1100,1,0);let ee=ze.scalo;ee&&(g.ancora(S.x,S.z-1100,ee,ee[2],ee[3]),se()),S.scalo.ombre(a,u.uSole.value)}B==="decollo"&&(A.distPista=-250,A.vel=42,R.taglia("decolla",!0)),B==="atterraggio"&&(A.allinea=G.allinea,A.avv=0,R.taglia("pista",!0)),B==="atterrato"&&(S.gruppo.visible||(S.posa(u.uScorri.value.x,u.uScorri.value.y-2600),S.gruppo.visible=!0,g.u.uPista.value.set(S.x,S.z-1100,1,0),S.scalo.ombre(a,u.uSole.value)),A.distPista=-300,A.vel=74,A.sbuffo=0,R.taglia("rullaggio",!0),R.scossa(.9)),B==="schianto"&&(A.vel=0,S.gruppo.visible=!1,g.u.uPista.value.z=0,R.taglia("mare",!0),R.scossa(1),A.sbuffo=0,g.nubi.visible=!1),!B&&ze.scalo&&(g.ancora(u.uScorri.value.x,u.uScorri.value.y,ze.parte,ze.rotta,ze.base),se()),B||(g.nubi.visible=!!ze.mareNubi,S.gruppo.visible=!1,g.u.uPista.value.z=0,R.taglia("davanti",!0))}function Ce(B){if(B=Zt(B|0,0,4),!(B===Re&&re===B)){if(Re=B,!Le){ft(B);return}Promise.race([tt(B),new Promise(ee=>setTimeout(ee,15e3))]).then(()=>{le&&Re===B&&re!==B&&ge(1,()=>{re!==Re&&ft(Re),G.sequenza&&me(null)})})}}function Qe(B){re===0&&!G.sequenza&&g.ancora(u.uScorri.value.x,u.uScorri.value.y,B?[.76,.235]:ze.parte,B?112:ze.rotta,ze.base)}function ae(B){for(let De in B)De in G&&B[De]!==void 0&&(G[De]=B[De]);let ee=G.fase==="lobby"||G.fase==="intro";G.motore=ee||!B.motore,ee&&(G.danno=0);let _e=G.fase==="scalo";_e!==!!A.calma&&(A.calma=_e,R.fissa=_e?"panorama":n&&n.cam||null,G.sequenza||(_e?R.taglia("panorama",!0):R.prossima())),ee!==A.vetrina&&(A.vetrina=ee,Qe(ee),G.sequenza||R.taglia(ee?"vetrina":"davanti",!0)),G.fase==="atterraggio"&&G.sequenza!=="atterraggio"&&G.sequenza!=="atterrato"&&G.sequenza!=="schianto"&&!A.inArrivo&&(A.inArrivo=!0,Le&&!(n&&n.fermo)?ge(1,()=>me("atterraggio")):me("atterraggio")),G.fase!=="atterraggio"&&G.fase!=="fine"&&(A.inArrivo=!1),(G.fase==="volo"||G.fase==="lobby"||G.fase==="scalo")&&(G.sequenza==="atterrato"||G.sequenza==="schianto"||G.sequenza==="atterraggio")&&(y.ripara(),ge(1,()=>me(null))),ee&&y.quantiPersi()&&y.ripara()}function ut(B){G.t+=B,G.seqT+=B,u.uTempo.value=G.t;let ee=(Te,nt,Lt)=>Te+(nt-Te)*(1-Math.exp(-B*Lt));A.q=ee(A.q,G.quota,.8),A.danno=ee(A.danno,G.danno,1.2),A.spinta*=Math.exp(-B*.9);let _e=Eb[re],De=G.sequenza,Ke=u.uScorri.value,ht=G.emergenza;ht!==A.emPrima&&(A.emPrima=ht,A.emT=0,ke(ht)),A.emT+=B;let b,L=0,z=G.rollio*.5,V=0,W=null,ve=ht==="turbolenza"?1:0;if(G.scossa=ee(G.scossa,ve*.9+A.danno*A.danno*.2+(G.motore?0:.1)+(re===3&&!De?.05:0),3),De==="decollo"){A.vel=Math.min(92,A.vel+B*15);let Te=Math.max(0,G.seqT-2.3);A.distPista-=A.vel*B,A.alt=4.02+Te*Te*6.5,V=Te>0||G.seqT>1.9?.2:0,W=-A.alt,G.seqT>4&&y.carrello(!1),G.seqT>6.4&&A.veloT<0&&ge(1,()=>me(null)),b=A.vel*B}else if(De==="atterraggio"){A.avv=ee(A.avv,G.avvicina,6),A.allinea=ee(A.allinea,G.allinea,3.5);let Te=A.avv,nt=1700*(1-Te)-300*Te,Lt=A.distPista;A.distPista=nt,b=Math.max(0,Lt-nt);let wt=1-Te;A.alt=4.02+112*Math.pow(wt,1.12),V=-.035+.11*Zt((Te-.82)/.18,0,1),W=-A.alt,G.scossa=Math.max(G.scossa,.12),z+=Math.sin(G.t*1.3)*.05*wt}else if(De==="atterrato")A.vel=Math.max(0,A.vel-B*(A.vel>12?8.5:3)),A.distPista-=A.vel*B,b=A.vel*B,A.alt=4.02,W=-4.02,z=0,V=.055*Zt(1-(G.seqT-.8)/1.5,0,1),G.scossa=Math.max(G.scossa,A.vel*.006),A.allinea=ee(A.allinea,A.fuori?A.fuori*1.15:0,A.fuori?1.1:.6),A.fuori&&(G.scossa=Math.max(G.scossa,A.vel*.016),z=Math.sin(G.t*5.1)*.012*Zt(A.vel/30,0,1)+A.fuori*.02);else if(De==="schianto")b=0,A.alt=.95,W=-.95,z=Math.sin(G.t*.8)*.022+.03,V=-.02+Math.sin(G.t*.63)*.014,G.scossa=0;else{A.vel=ee(A.vel,A.vetrina?45:190,1),b=A.vel*B;let Te=_e[0]+(_e[1]-_e[0])*Zt(A.q,0,1),nt=A.alt;A.alt=A.altPrima===void 0?Te:ee(A.alt,Te,1),A.altPrima=1,A.salita=ee(A.salita,Zt((A.alt-nt)/Math.max(B,.001)/90,-1,1),1.5),V=.035+A.salita*.1+A.spinta*.035-A.danno*.03,z+=Math.sin(G.t*.37)*.035+Math.sin(G.t*.9)*.05*A.danno+(G.motore?0:-.1),L=Math.sin(A.roll)*26*B,ht==="ostacolo"&&(L+=Math.sin(A.roll)*20*B)}ve&&(A.rollV+=(Math.random()-.5)*14*B,z+=Math.sin(G.t*3.1)*.09),A.rollV+=((z-A.roll)*5.2-A.rollV*3)*B,A.roll+=A.rollV*B,A.pitch=ee(A.pitch,V,1.6),Ke.x+=L,Ke.y-=b,De&&De!=="schianto"&&(Ke.y=S.z+A.distPista,Ke.x=S.x+(De==="atterraggio"||De==="atterrato"?A.allinea*46:0));let Ne=y.gruppo,Se=De?0:1,we=G.scossa;Ne.position.set(Math.sin(G.t*.43)*.5*Se+Math.sin(G.t*23)*.03*we,(Math.sin(G.t*.61)*.55+A.spinta*1.1-A.danno*.5)*Se+Math.sin(G.t*27)*.06*we+(ve?Math.sin(G.t*4.3)*.9+Math.sin(G.t*7.1)*.4:0),0),De==="schianto"&&(Ne.position.y=Math.sin(G.t*.9)*.16),rt.set(A.pitch+Math.sin(G.t*21)*.0016*we,0,-A.roll+Math.sin(G.t*25)*.0035*we),Ne.quaternion.setFromEuler(rt),(De==="atterraggio"||De==="atterrato")&&(rt.set(A.pitch,A.fuori&&De==="atterrato"?0:-(G.allinea-A.allinea)*.25,-A.roll,"YXZ"),Ne.quaternion.setFromEuler(rt)),Ne.updateMatrixWorld(),G.suolo=W,G.rpm=De==="schianto"?0:1;let Ze=De==="schianto"||De==="atterrato"||De==="decollo"&&G.seqT<3;y.u.uFless.value=(Ze?-.15:.75)+Math.sin(G.t*2.1)*(.05+.28*A.danno+ve*.35)+Math.sin(G.t*17)*.05*we+A.spinta*.15,y.u.uFlessAs.value=Math.sin(G.t*2.9)*(.05*A.danno+ve*.22)-A.rollV*.25,y.u.uTremo.value=Ze?0:Math.sin(G.t*22)*(.006+.05*we+(ve?.055:0)+A.danno*.03)*(.6+.4*Math.sin(G.t*1.7)),y.u.uFlap.value=ee(y.u.uFlap.value,De==="atterraggio"||De==="atterrato"?.52:De==="decollo"?.2:0,2),y.u.uFuliggine.value=Zt(A.danno*1.1-.15+(G.motore?0:.5),0,1),y.aggiorna(B,G),mt(B),gc(B),mc();let it=A.alt-(ze.mareNubi||0);g.aggiorna(A.alt,it),S.aggiorna(B,Ke,A.alt,l,fe),x.aggiorna(B,G,A,M),R.aggiorna(B,G,Ne),Sf(B),R.stacco&&(R.stacco=!1,I.taglio()),l.updateMatrixWorld(),_.base=_e[2],_.mesh.visible=De!=="schianto"||!0,_.aggiorna(b,L,A.alt,l.position),M.aggiorna(B,W===null?-1e9:W),I.aggiorna(B,l,A.alt,Ke,_e[2]),re===3&&!De&&(A.lampT-=B,A.lampT<0&&(A.lampT=3.5+Math.random()*6,w.colpo(l.position,A.alt,R.m))),w.aggiorna(B,u.uLampo.value),w.pioggia.visible&&(w.uP.uForza.value=1,w.uP.uVel.value.set(0,-14,De?20:85)),N.position.copy(u.uSole.value).multiplyScalar(70);let vt=u.uLampo.value;if(N.color.copy(u.uColSole.value),N.color.r+=vt.r*1.2,N.color.g+=vt.g*1.2,N.color.b+=vt.b*1.2,A.veloT>=0){let Te=A.vero||B;A.vero=0,A.veloT+=Math.min(Te,.28),Z.uTv.value+=Te;let nt=A.veloT/A.veloDur,Lt=yt=>(yt=Zt(yt,0,1),yt*yt*(3-2*yt)),wt=Lt(nt/.4)*Lt((1-nt)/.48);if(Z.uA.value=wt*A.veloMax,nt>.44&&A.veloFa){let yt=A.veloFa;A.veloFa=null,yt()}nt>=1&&(A.veloT=-1,Z.uA.value=0),X.visible=Z.uA.value>.003}else if(!De&&!ht&&G.fase!=="lobby"&&(A.passaT-=B,A.passaT<0)){A.passaT=16+Math.random()*16;let Te=A.alt-_e[2];Te>-500&&Te<900&&ge(1.3,null,.72)}}function ke(B){if(!B){G.sequenza||(x.via(),R.prossima());return}G.sequenza||(B==="turbolenza"?R.taglia("inseguimento",!0):B==="motore"?R.taglia("avaria",!0):B==="ostacolo"?(x.arriva(),R.taglia("avanti",!0)):B==="ispettore"?R.taglia("fianco",!0):R.taglia("passaggio",!0))}let Ee=B=>Ye.copy(B).applyMatrix4(y.gruppo.matrixWorld);function mt(B){let ee=G.sequenza,_e=et==="basso",De=ee==="schianto"?1.5:ee==="atterrato"?Math.max(4,A.vel):74,Ke=Zt((A.danno-.18)*1.5,0,1)+(G.motore?0:.5),ht=_e?22:62;if(Ke>.02)for(A.fumoR+=B*ht*(ee==="schianto"?.25:.45+.55*Zt(Ke,0,1));A.fumoR>1;){A.fumoR--;let L=Ee(y.motoreSx),z=Zt(.45+Ke,0,1.3),V=.2-.165*Zt(Ke,0,1),W=ee==="schianto"?2.6:.4;M.nasci(dc,L.x+(Math.random()-.5)*.5,L.y+(Math.random()-.5)*.5,L.z+Math.random()*De/ht,(Math.random()-.5)*2.2,W+(Math.random()-.5)*1.6,De*(.9+Math.random()*.2),.7*z,(_e?8:7)*z,_e?2:2.4,Zt(.3+Ke*.45,0,.8),V,V*.96,V*.92)}let b=ee==="schianto"?0:Zt((A.danno-.55)*2.2,0,1)+(G.motore?0:.85);if(b>.05)for(A.fuocoR+=B*(_e?16:30);A.fuocoR>1;){A.fuocoR--;let L=Ee(y.motoreSx),z=Zt(.55+b*.6,0,1.2)*(.75+Math.random()*.5);M.nasci(lv,L.x+(Math.random()-.5)*.9,L.y+(Math.random()-.5)*1,L.z-2.6+Math.random()*3.2,(Math.random()-.5)*1.5,Math.random()*1.2,7+Math.random()*9,.75*z,1.15*z,.22+Math.random()*.2,.34/ze.esposizione),Math.random()<.22&&M.nasci(mf,L.x,L.y,L.z,(Math.random()-.5)*6,Math.random()*4,30+Math.random()*20,.06,.02,.5+Math.random()*.5,.35/ze.esposizione)}if(ee==="atterrato"&&G.seqT<1.3)for(A.sbuffo+=B*(_e?24:50);A.sbuffo>1;){A.sbuffo--;let L=Math.random()<.5?-3.8:3.8;M.nasci(dc,L+(Math.random()-.5),-3.7,1.5,(Math.random()-.5)*3,1+Math.random()*2,A.vel*.72,.6,5.5,1.6,.55,.75,.75,.77)}if(ee==="schianto"){if(G.seqT<.8)for(A.sbuffo+=B*(_e?14:30);A.sbuffo>1;){A.sbuffo--;let L=Math.random()<.5?-1:1;M.nasci(pc,L*(2+Math.random()*3),-.6,-14+Math.random()*22,L*(3+Math.random()*6),4+Math.random()*6,(Math.random()-.5)*5,.5,2.4+Math.random()*2,1.1+Math.random()*.5,.42,.9,.93,.95)}for(A.vapR=(A.vapR||0)+B*(_e?4:7)*Math.exp(-G.seqT/25);A.vapR>1;){A.vapR--;let L=Ee(Math.random()<.5?y.motoreSx:y.motoreDx);M.nasci(dc,L.x+(Math.random()-.5)*1.2,-.5,L.z-1+Math.random()*2,.5+(Math.random()-.5)*.8,1+Math.random()*.9,1.1+Math.random()*.8,.6+Math.random()*.5,2.6+Math.random()*2.4,3.2+Math.random()*1.6,.2+Math.random()*.12,.86,.88,.9)}}}let zt=[new C(-17.1,.9,5.2),new C(17.1,.9,5.2),new C(0,2.18,-3.5),new C(0,-2.5,-1),new C(0,1.4,20.6),new C(-2.3,-1.25,-5.2),new C(2.3,-1.25,-5.2)],ti=[-2.3,2.3].map(B=>{let ee=new oi(.25,6.5,46,28,1,!0);ee.translate(0,-23,0),ee.rotateX(Math.PI/2*-1+Math.PI-.06);let _e=new Be(ee,null);return _e.position.set(B,-1.25,-5.3),_e.frustumCulled=!1,_e.renderOrder=11,_e.visible=!1,y.gruppo.add(_e),_e});ti[0].material=ti[1].material=new je({uniforms:{uF:{value:1},uTempo:u.uTempo,uRumori:h.rumori},transparent:!0,depthWrite:!1,side:Nt,blending:_i,blendSrc:Wt,blendDst:Wt,vertexShader:"varying vec3 vN, vV, vL; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); vV = p.xyz; vN = normalMatrix * normal; vL = position; gl_Position = projectionMatrix * p; }",fragmentShader:`uniform float uF, uTempo; uniform sampler2D uRumori; varying vec3 vN, vV, vL; void main(){ float q = length(vL) / 46.0, b = pow(abs(dot(normalize(vN), normalize(vV))), 2.2), n = texture2D(uRumori, vec2(vL.x * 0.05 + vL.y * 0.04, vL.z * 0.02 + uTempo * 0.9)).b;
      gl_FragColor = vec4(vec3(1.0, 0.95, 0.84) * uF * b * (0.35 + 1.1 * n) * (1.0 - q) * (1.0 - q) / (1.0 + q * 9.0), 0.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function mc(){let B=!!(et!=="basso"&&(ze.notte||G.sequenza&&ze.mareNubi)&&G.sequenza!=="schianto");ti[0].visible=ti[1].visible=B,ti[0].material.uniforms.uF.value=(ze.notte?.55:.5)/ze.esposizione;let ee=ze.notte?.42:.9/ze.esposizione*.35,_e=y.u.uFless.value,De=G.t,Ke=Mf(De*.9)<.05||Mf(De*.9)>.12&&Mf(De*.9)<.16?1:0,ht=Mf(De*.8+.4)<.09?1:0,b=ze.notte?1:.55;for(let L=0;L<7;L++){at.copy(zt[L]),L<2&&(at.y+=_e,y.vero||at.set(Math.sign(at.x)*16.8,.3,3.5));let z=Ee(at);L===0?M.luce(0,z.x,z.y,z.z,1.1*b,2.2*ee+Ke*9*ee,1,.1+Ke*.8,.07+Ke*.8):L===1?M.luce(1,z.x,z.y,z.z,1.1*b,2.2*ee+Ke*9*ee,.1+Ke*.9,1,.35+Ke*.6):L<4?M.luce(L,z.x,z.y,z.z,1.1*b,ht*4*ee,1,.09,.04):L===4?M.luce(4,z.x,z.y,z.z,1.1*b,1.8*ee,1,1,1):M.luce(L,z.x,z.y,z.z,1*b,G.sequenza==="atterraggio"||G.sequenza==="decollo"||G.sequenza==="atterrato"||ze.notte?5*ee:0,1,.95,.85)}}let Sn=new C;function Sf(B){l.getWorldDirection(Sn);let ee=ze.notte?0:Zt((Sn.dot(u.uSole.value)-.86)/.12,0,1);A.occhio=R.stacco?ee*.5:(A.occhio||0)+(ee-(A.occhio||0))*(1-Math.exp(-B*.9)),a.toneMappingExposure=ze.esposizione*(1.06-.24*A.occhio)}function gc(B){if(G.sequenza&&G.sequenza!=="decollo"&&G.sequenza!=="atterraggio")return;let ee=et==="basso",_e=74,De=Zt(Math.abs(A.rollV)*2.4+Math.abs(A.roll)*1.6+A.spinta*.5-.12,0,1)*(ze.notte?.5:1);if(!ee&&De>.05)for(A.scieR=(A.scieR||0)+B*46;A.scieR>1;){A.scieR--;for(let Ke=0;Ke<2;Ke++){at.copy(zt[Ke]),at.y+=y.u.uFless.value,at.z+=1;let ht=Ee(at);M.nasci(pc,ht.x,ht.y,ht.z+Math.random()*1.6,0,-.5,_e,.1,.55,.55,.3*De,1,1,1)}}if(E.mesh.visible=!!(!ee&&ze.condensa&&G.motore&&!G.sequenza),A.brandT=(A.brandT===void 0?3:A.brandT)-B,A.brandT<0&&!G.sequenza&&ze.notte){A.brandT=2.2+Math.random()*5,l.getWorldDirection(Sn);let Ke=ee?1:3;for(let ht=0;ht<Ke;ht++)M.nasci(pc,l.position.x+Sn.x*16+(Math.random()-.5)*16,l.position.y+Sn.y*16-3+(Math.random()-.5)*7,l.position.z+Sn.z*16-50-ht*9,0,0,88,5,7,1.25,.13,1,1,1)}}let vc={raggi:0,calore:0,tinta:new he,motori:[new C,new C],getto:new C};function rn(B=.033){a.info.reset();let ee=G.sequenza?Zt(1.6-A.alt/60,0,1):0;d.uSagomaK.value=ee,d.uSagomaR.value=.9+Math.max(0,A.alt-4)*.16,ee>.01&&y.vero&&(v.position.copy(u.uSole.value).multiplyScalar(120),v.up.set(0,1,.01),v.lookAt(0,0,0),v.updateMatrixWorld(),d.uSagomaM.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),y.sagoma(a,f,v)),l.updateMatrixWorld();let _e=G.sequenza?Zt(1.5-A.alt/50,0,1):0;if(_e>.01&&p.rt&&(N.layers.enable(1),q.layers.enable(1),p.includi(y.gruppo),Me?M.mesh.layers.disable(1):p.includi(M.mesh),p.includi(S.luci)),p.disegna(a,o,l,-A.alt,_e),I.disegna(l),U.pronta&&et!=="basso"&&!(n&&n.senzaLente)){U.disegna(o,l,u.uScorri.value.x,A.alt,u.uScorri.value.y,B);let De=G.motore&&G.rpm>0,Ke=vc;Ke.raggi=ze.notte?0:.85*(1-Z.uA.value),Ke.calore=De&&!ze.notte?G.sequenza?1:.7:0,Ke.motori[0].copy(y.motoreSx).applyMatrix4(y.gruppo.matrixWorld),Ke.motori[1].copy(y.motoreDx).applyMatrix4(y.gruppo.matrixWorld),Ke.getto.set(0,0,1).transformDirection(y.gruppo.matrixWorld);let ht=Math.max(u.uColSole.value.r,.001);Ke.tinta.copy(u.uColSole.value).multiplyScalar(.62/ht),O.disegna(U.A,l,u,Ke)}else a.render(o,l)}let Sr=!1;function br(B){if(Xe=le&&qe&&!bt?requestAnimationFrame(br):0,!Xe||!Le||D.meta&&(Sr=!Sr))return;let ee=ct?B-ct:16;ct=B,D.misura(ee),A.vero=ee/1e3,ut(Zt(ee/1e3,.001,.07)),rn(Zt(ee/1e3,.001,.07))}let Wa=B=>{B.preventDefault(),bt=!0,cancelAnimationFrame(Xe),Xe=0,i("perso")};s.addEventListener("webglcontextlost",Wa);let Ps=()=>{ct=0,D.riparti()};document.addEventListener("visibilitychange",Ps),$(e==="auto"?"basso":e);let Is=n&&n.tratta!==void 0?n.tratta:0;Re=Is,ft(Is),y.facce(["\u{1F920}","\u{1F60E}","\u{1F913}","\u{1F978}","\u{1F631}","\u{1F921}"].map(B=>({e:B,stato:"a"})));let Er=de(),ss=[k(Is),c.in(h.rumori,"rumori.webp",{ridotta:!1,aniso:Er?2:8}),c.in(h.onde,"onde.webp",{aniso:2}),c.in(h.nubi,"nubi.webp",{ridotta:Er,ripeti:!1}),y.carica(c,Er).catch(B=>console.warn("scena: modello non caricato,",B.message)),y.svale(t+"../svale.webp").catch(()=>{})];if(e==="alto"&&ss.push(I.prepara(c)),await Promise.race([Promise.all(ss),new Promise(B=>setTimeout(B,9e3))]),le&&re!==Is&&await Promise.race([k(re),new Promise(B=>setTimeout(B,12e3))]),!le)return null;if(a.getContext().isContextLost())throw new Error("contesto WebGL perso");e!=="auto"&&e!=="basso"&&(Et.pieno=!0),J();try{await Promise.race([Oe(),new Promise(B=>setTimeout(B,6e3))])}catch(B){}Le=!0,A.vetrina=!0,Qe(!0),R.taglia("vetrina",!0),ut(.016),rn(),i(et),n&&n.fermo||(Xe=requestAnimationFrame(br));let xc={tratta:Ce,stato:ae,evento:pe,ridimensiona:J,facce:B=>y.facce(B||[]),qualita(B){D.scegli(B)},attiva(B){qe!==!!B&&(qe=!!B,ct=0,D.riparti(),qe&&!Xe&&le&&!bt&&(Xe=requestAnimationFrame(br)))},statistiche:()=>({tratta:re,mappa:Et.vista||"",fps:Math.round(D.fps*10)/10,livello:et,scala:Math.round(ne*(D.meta,1)*100)/100,meta:D.meta,pixel:xe+"x"+fe,chiamate:a.info.render.calls,triangoli:a.info.render.triangles,texture:a.info.memory.textures}),distruggi(){if(le){le=!1,cancelAnimationFrame(Xe),s.removeEventListener("webglcontextlost",Wa),document.removeEventListener("visibilitychange",Ps),c.vivo=!1;for(let B of[g,_,y,M,w,S,x,I,E])B.distruggi();m.geometry.dispose(),m.material.dispose(),f.dispose(),p.distruggi(),X.material.dispose(),be.geometry.dispose(),ce.dispose(),N.dispose(),Y&&Y.dispose(),Q.dispose(),Ge&&Ge.lut.dispose(),U.elimina(),O.distruggi();for(let B of ti)B.geometry.dispose();ti[0].material.dispose();for(let B in h)h[B].value.dispose();a.dispose()}}};return n&&(xc.debug={S:G,L:A,regia:R,aereo:y,passo:ut,disegna:rn,R:a,scena:o,cam:l,inizia:me,applicaTratta:ft,governo:D,U:u,terra:g,nuvole:_,volume:I,configura:$}),xc}return xv(wb);})();
