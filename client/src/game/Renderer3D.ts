import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  ARENA,
  BallState,
  CAR_CATALOG,
  CarCosmetics,
  CarState,
  GameEvent,
  MatchState,
  PHYSICS,
  Team,
} from '@turbo-swipe/shared';
import { getCarWrapMaps } from './WrapTextures';
import {
  createBoostPlumeMaterial,
  createGoalFieldMaterial,
  createHexCageMaterial,
  createNeonStadiumPMREM,
  createPitchRoughnessTexture,
  createSpeedLinesMaterial,
  createTurntableTextures,
} from './ArenaShaders';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  r: number;
  g: number;
  b: number;
  gravity: number;
  stretch: number;
}

interface PooledShockwave {
  active: boolean;
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface CarVisual {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  modelOffset: THREE.Group;
  modelRoot: THREE.Object3D | null;
  clonedMaterials: THREE.Material[];
  modelId: string;
  paintHex: string;
  boostHex: string;
  wrapId: string;
  wheelFront: THREE.Object3D | null;
  wheelBack: THREE.Object3D | null;
  legsA: THREE.Object3D | null;
  legsB: THREE.Object3D | null;
  thrusterMat: THREE.MeshStandardMaterial | null;
  flameOuterL: THREE.Mesh;
  flameOuterR: THREE.Mesh;
  flameMat: THREE.ShaderMaterial;
  boostGlowFloor: THREE.Mesh;
  boostRibbonMesh: THREE.Mesh;
  boostRibbonGeo: THREE.BufferGeometry;
  boostRibbonMat: THREE.MeshBasicMaterial;
  boostRibbonXY: Float32Array;
  boostRibbonActive: number;
  underglow: THREE.Mesh;
  flipRing: THREE.Mesh;
  sonicCone: THREE.Mesh;
  shadowBlob: THREE.Mesh;
  nameSprite: THREE.Sprite;
  noseArrow: THREE.Mesh | null;
  cachedName: string;
}

interface ReplayCarFrame {
  id: string;
  x: number;
  y: number;
  angle: number;
  facing: 1 | -1;
  airRollAngle: number;
  isBoosting: boolean;
  wheelSpin: number;
  hidden: boolean;
}

interface ReplayFrame {
  ballX: number;
  ballY: number;
  ballRotX: number;
  ballRotZ: number;
  cars: ReplayCarFrame[];
}

const MAX_PARTICLES = 420;
const TRAIL_SEGMENTS = 22;
const CAR_TRAIL_SEGMENTS = 14;
const SHOCKWAVE_POOL_SIZE = 8;
const CROWD_COUNT = 260;
const REPLAY_MAX_FRAMES = 150;

/**
 * Helper to create a positioned BoxGeometry for static batch merging (collapses ~85 draw calls -> 6!).
 */
function placedBox(w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return g;
}

export class Renderer3D {
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private loader = new GLTFLoader();
  private readonly isMobile: boolean;

  private carTemplates = new Map<string, { scene: THREE.Group; minY: number }>();
  private loadingPromises = new Map<string, Promise<void>>();
  private ballTemplate: THREE.Group | null = null;
  private idlePrefetchStarted = false;

  private carVisuals = new Map<string, CarVisual>();
  private ballRoot = new THREE.Group();
  private ballMeshGroup = new THREE.Group();
  private ballCoreMat: THREE.MeshStandardMaterial | null = null;
  private ballRing: THREE.Object3D | null = null;
  private ballShadow: THREE.Mesh;
  private ballLight: THREE.PointLight;
  private screenPoint = new THREE.Vector3();
  private ballHalo: THREE.Sprite;

  // Shared geometries reused across all car instances (saves GPU memory & disposal work)
  private sharedPlumeGeo: THREE.CylinderGeometry;
  private sharedSonicGeo: THREE.ConeGeometry;
  private sharedFlipRingGeo: THREE.RingGeometry;
  private sharedUnderglowGeo: THREE.PlaneGeometry;
  private sharedShadowBlobTex: THREE.CanvasTexture;

  // Zero-allocation Float32Array ring buffer for ball plasma ribbon
  private ballTrailXY = new Float32Array(TRAIL_SEGMENTS * 2);
  private ballTrailInit = false;
  private ballTrailGeo: THREE.BufferGeometry;
  private ballTrailMesh: THREE.Mesh;
  private ballTrailMat: THREE.MeshBasicMaterial;

  // Showcase turntable
  private showcaseGroup = new THREE.Group();
  private showcaseRingMat!: THREE.MeshBasicMaterial;
  private showcaseKeyLight!: THREE.PointLight;
  private showcaseCarVisual: CarVisual | null = null;
  private showcaseAngle = 0.62;
  private mode: 'showcase' | 'match' = 'showcase';

  // Shared shader uniforms
  private sharedTime = { value: 0 };
  private hexSharedUniforms = {
    uTime: this.sharedTime,
    uBallPos: { value: new THREE.Vector3(0, 6, 0) },
    uBallColor: { value: new THREE.Color('#00f0ff') },
  };
  private blueGoalFieldMat!: THREE.ShaderMaterial;
  private orangeGoalFieldMat!: THREE.ShaderMaterial;
  private speedLinesMat!: THREE.ShaderMaterial;
  private speedLinesMesh!: THREE.Mesh;

  private spotlights: THREE.Mesh[] = [];
  private crowdMesh!: THREE.InstancedMesh;
  private crowdBasePos: { x: number; y: number; z: number; phase: number }[] = [];
  private crowdExcitement = 0;
  private crowdAccum = 0;
  private boostPadRings: THREE.Mesh[] = [];

  // 67LORD Background Cameos
  private lavatriceGroup = new THREE.Group();
  private lavatriceDrum: THREE.Object3D | null = null;
  private fridgeGroup = new THREE.Group();
  private broccoliGroup = new THREE.Group();
  private replacementMoon: THREE.Object3D | null = null;

  private jumbotronCanvas!: HTMLCanvasElement;
  private jumbotronCtx!: CanvasRenderingContext2D;
  private jumbotronTex!: THREE.CanvasTexture;
  private lastJumbotronKey = '';

  // Single-draw-call Instanced Velocity-Stretched Spark Pool
  private particles: Particle[] = [];
  private particleMesh: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private tmpVecA = new THREE.Vector3();
  private tmpVecB = new THREE.Vector3();
  private tmpQuat = new THREE.Quaternion();
  private readonly unitZ = new THREE.Vector3(0, 0, 1);

  // Pre-pooled shockwaves (zero per-hit allocations)
  private shockwavePool: PooledShockwave[] = [];
  private glowTex: THREE.CanvasTexture;

  private camPos = new THREE.Vector3(0, 10, 36);
  private camTarget = new THREE.Vector3(0, 7.5, 0);
  private showcaseCamGoal = new THREE.Vector3(0.95, 2.18, 7.6);
  private currentFov = 42;
  private currentRoll = 0;
  private speedLineIntensity = 0;
  private shakeIntensity = 0;
  private clockSec = 0;
  private viewportW = 0;
  private viewportH = 0;
  private resizeObserver: ResizeObserver | null = null;

  // Instant Goal Replay ring buffer
  private replayFrames: ReplayFrame[] = [];
  private replaySampleAccum = 0;
  private replayPlayhead = 0;
  private replayActive = false;
  private replayScorerLabel = '';

  // Adaptive DPR & Dynamic Resolution Scaling for locked iPhone FPS
  private quality: 'ultra' | 'balanced' = 'ultra';
  private drsScale = 1.0;
  private drsFrameAccum = 0;
  private drsFrameCount = 0;
  private drsLastAdjust = 0;
  private sunLight!: THREE.DirectionalLight;

  constructor(canvas: HTMLCanvasElement) {
    this.isMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      // Skip unused swapchain MSAA on mobile when EffectComposer renders to FBO (saves VRAM + bandwidth!)
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = true;
    // Standard PCFShadowMap is ~3x faster per fragment on iPhone TBDR GPUs than PCFSoftShadowMap!
    this.renderer.shadowMap.type = this.isMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#130b2e', 0.0044);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.25, 300);
    this.scene.add(this.camera);

    // Offline local Draco WASM decoder for compressed GLBs (~65-75% smaller downloads!)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('draco/');
    this.loader.setDRACOLoader(dracoLoader);

    // Custom Synthwave Neon Stadium PMREM IBL (baked once, 0 ms/frame)
    this.scene.environment = createNeonStadiumPMREM(this.renderer);
    this.scene.environmentIntensity = 1.28;

    // Ultra-fast Selective Bloom Composer:
    // On iPhone/mobile, samples=0 on HalfFloat FBO + 0.35x Bloom cuts GPU bandwidth by >50%!
    const initW = Math.max(1, window.innerWidth);
    const initH = Math.max(1, window.innerHeight);
    const bloomScale = this.isMobile ? 0.35 : 0.5;
    const rt = new THREE.WebGLRenderTarget(initW, initH, {
      type: THREE.HalfFloatType,
      samples: this.isMobile ? 0 : 4,
    });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, Math.floor(initW * bloomScale)), Math.max(1, Math.floor(initH * bloomScale))),
      0.32,
      0.46,
      1.06
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.applyPixelRatio();

    this.glowTex = this.createRadialGlowTexture();
    this.sharedShadowBlobTex = this.createShadowBlobTexture();

    // Shared car VFX geometries (reused by all cars with 0 duplicate buffers!)
    this.sharedPlumeGeo = new THREE.CylinderGeometry(0.24, 0.03, 1.85, 12, 1, true);
    this.sharedPlumeGeo.rotateZ(-Math.PI / 2);
    this.sharedPlumeGeo.translate(-0.92, 0, 0);

    this.sharedSonicGeo = new THREE.ConeGeometry(0.98, 1.85, 12, 1, true);
    this.sharedSonicGeo.rotateZ(-Math.PI / 2);

    this.sharedFlipRingGeo = new THREE.RingGeometry(0.86, 1.04, 24);
    this.sharedUnderglowGeo = new THREE.PlaneGeometry(2.9, 1.8);

    // Camera-locked supersonic edge speed-lines overlay
    this.speedLinesMat = createSpeedLinesMaterial(this.sharedTime);
    this.speedLinesMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.speedLinesMat);
    this.speedLinesMesh.frustumCulled = false;
    this.speedLinesMesh.renderOrder = 999;
    this.speedLinesMesh.visible = false;
    this.scene.add(this.speedLinesMesh);

    this.buildSkyDome();
    this.setupLighting();
    this.buildArena();

    // Ball setup
    this.ballShadow = this.createShadowBlob(1.75);
    this.scene.add(this.ballShadow);
    this.ballLight = new THREE.PointLight('#00f0ff', 6.5, 16);
    this.ballRoot.add(this.ballLight);

    this.ballHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: '#00f0ff',
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.ballHalo.scale.set(4.8, 4.8, 1);
    this.ballRoot.add(this.ballHalo);
    this.ballRoot.add(this.ballMeshGroup);
    this.scene.add(this.ballRoot);

    // Tapered 3D plasma ribbon trail for the ball
    this.ballTrailGeo = new THREE.BufferGeometry();
    const posArr = new Float32Array(TRAIL_SEGMENTS * 2 * 3);
    const idxArr: number[] = [];
    for (let i = 0; i < TRAIL_SEGMENTS - 1; i++) {
      const a = i * 2;
      idxArr.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    this.ballTrailGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    this.ballTrailGeo.setIndex(idxArr);
    this.ballTrailMat = new THREE.MeshBasicMaterial({
      color: '#00f0ff',
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ballTrailMesh = new THREE.Mesh(this.ballTrailGeo, this.ballTrailMat);
    this.ballTrailMesh.frustumCulled = false;
    this.scene.add(this.ballTrailMesh);

    this.buildShowcaseTurntable();
    this.scene.add(this.showcaseGroup);

    // Single-draw-call Instanced Velocity-Stretched Spark Pool
    const pGeo = new THREE.OctahedronGeometry(0.14, 0);
    const pMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, MAX_PARTICLES);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.frustumCulled = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false, x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1, size: 0.1, r: 1, g: 1, b: 1, gravity: 0, stretch: 1,
      });
      this.dummy.position.set(0, -100, 0);
      this.dummy.scale.set(0.001, 0.001, 0.001);
      this.dummy.updateMatrix();
      this.particleMesh.setMatrixAt(i, this.dummy.matrix);
      this.particleMesh.setColorAt(i, this.tmpColor.setRGB(1, 1, 1));
    }
    this.scene.add(this.particleMesh);

    // Pre-pooled Shockwave rings
    const swGeo = new THREE.RingGeometry(0.72, 1.0, 28);
    for (let i = 0; i < SHOCKWAVE_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: '#00f0ff',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(swGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.shockwavePool.push({ active: false, mesh, mat, life: 0, maxLife: 1, maxScale: 5 });
    }

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleDelayedResize);
    window.visualViewport?.addEventListener('resize', this.handleResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.handleResize());
      this.resizeObserver.observe(canvas);
    }
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.handleResize();
  }

  /**
   * Staged First-Load Boot Loader:
   * Loads ONLY the player's equipped car + ball, pre-generates the active wrap texture,
   * and pre-compiles GPU shaders so the first frame renders smoothly with zero pop-in!
   * Other 7 vehicles load lazily on demand (and silently during idle menu time).
   */
  async preloadCoreAssets(
    cosmetics: CarCosmetics,
    onProgress: (pct: number, label: string) => void
  ): Promise<void> {
    onProgress(18, 'Building 67LORD Arena...');
    await new Promise((r) => setTimeout(r, 0));

    onProgress(32, 'Loading Rocket Ball & Vehicle...');
    let doneCount = 0;
    const bump = (label: string) => {
      doneCount++;
      onProgress(32 + doneCount * 24, label);
    };

    const loadBall = new Promise<void>((resolve) => {
      this.loader.load(
        'models/ball.glb?v=3',
        (gltf) => {
          this.ballTemplate = gltf.scene;
          this.attachBallModel();
          bump('Mounting Rocket Ball...');
          resolve();
        },
        undefined,
        () => {
          const geo = new THREE.IcosahedronGeometry(PHYSICS.BALL_RADIUS, 2);
          const mat = new THREE.MeshPhysicalMaterial({ color: '#e2e8f0', metalness: 0.68, roughness: 0.2, clearcoat: 1.0 });
          this.ballMeshGroup.add(new THREE.Mesh(geo, mat));
          bump('Mounting Rocket Ball...');
          resolve();
        }
      );
    });

    const loadEquippedCar = this.loadCarModel(cosmetics.modelId).then(() => {
      bump('Painting Sponsor Wrap...');
    });

    // Pre-generate active wrap texture in parallel with network loads
    getCarWrapMaps(cosmetics.wrapId ?? '67lord', cosmetics.paintHex);

    await Promise.all([loadBall, loadEquippedCar]);

    onProgress(86, 'Warming GPU Shaders...');
    this.setMode('showcase', cosmetics);
    // Pre-compile all WebGL shader programs before revealing the canvas (zero first-frame stutter!)
    this.renderer.compile(this.scene, this.camera);
    this.renderFrame();

    onProgress(100, 'Ready to Launch!');
  }

  /**
   * Silently prefetches the remaining 7 garage cars one-by-one during idle home screen time
   * so opening Garage feels instant without slowing initial boot or match FPS!
   */
  startIdleGaragePrefetch(exceptModelId: string): void {
    if (this.idlePrefetchStarted) return;
    this.idlePrefetchStarted = true;
    const queue = CAR_CATALOG.map((c) => c.id).filter((id) => id !== exceptModelId);

    const scheduleNext = () => {
      if (queue.length === 0) return;
      const run = () => {
        // Pause background prefetch while actively playing a match
        if (this.mode === 'match') {
          setTimeout(scheduleNext, 3000);
          return;
        }
        const nextId = queue.shift();
        if (!nextId) return;
        void this.loadCarModel(nextId).finally(() => {
          setTimeout(scheduleNext, 450);
        });
      };
      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(
          run,
          { timeout: 2500 }
        );
      } else {
        setTimeout(run, 650);
      }
    };
    setTimeout(scheduleNext, 1400);
  }

  setQuality(q: 'ultra' | 'balanced'): void {
    this.quality = q;
    this.renderer.shadowMap.enabled = q === 'ultra';
    this.drsScale = 1.0;
    this.applyPixelRatio();
  }

  /**
   * Smart iPhone DPR cap + Dynamic Resolution Scaling (DRS).
   */
  private applyPixelRatio(w?: number, h?: number): void {
    const baseMax = this.quality === 'ultra' ? (this.isMobile ? 1.85 : 2.0) : 1.35;
    const targetDpr = Math.max(1.0, Math.min(window.devicePixelRatio || 1, baseMax) * this.drsScale);
    this.renderer.setPixelRatio(targetDpr);
    this.composer.setPixelRatio(targetDpr);
    const canvas = this.renderer.domElement;
    const cw = Math.max(1, w ?? Math.round(canvas.clientWidth || window.innerWidth));
    const ch = Math.max(1, h ?? Math.round(canvas.clientHeight || window.innerHeight));
    const bloomScale = this.isMobile ? 0.35 : 0.5;
    this.bloomPass.resolution.set(
      Math.max(1, Math.floor(cw * bloomScale)),
      Math.max(1, Math.floor(ch * bloomScale))
    );
  }

  private updateDynamicResolution(dt: number): void {
    if (this.clockSec < 2.2) return;
    this.drsFrameAccum += dt;
    this.drsFrameCount++;
    if (this.drsFrameCount < 45) return;

    const avgMs = (this.drsFrameAccum / this.drsFrameCount) * 1000;
    this.drsFrameAccum = 0;
    this.drsFrameCount = 0;

    if (this.clockSec - this.drsLastAdjust < 1.6) return;

    let nextScale = this.drsScale;
    if (avgMs > 18.5 && this.drsScale > 0.72) {
      nextScale = Math.max(0.72, this.drsScale - 0.08);
    } else if (avgMs < 11.0 && this.drsScale < 1.0) {
      nextScale = Math.min(1.0, this.drsScale + 0.06);
    }
    if (Math.abs(nextScale - this.drsScale) > 0.01) {
      this.drsScale = nextScale;
      this.drsLastAdjust = this.clockSec;
      this.applyPixelRatio();
    }
  }

  private handleResize = (): void => {
    const canvas = this.renderer.domElement;
    const w = Math.max(1, Math.round(canvas.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(canvas.clientHeight || window.innerHeight));
    this.viewportW = w;
    this.viewportH = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.applyPixelRatio(w, h);
  };

  private handleDelayedResize = (): void => {
    this.handleResize();
    setTimeout(this.handleResize, 120);
    setTimeout(this.handleResize, 340);
  };

  private updateShadowFrustum(mode: 'showcase' | 'match'): void {
    const cam = this.sunLight.shadow.camera;
    if (mode === 'showcase') {
      cam.left = -5.5;
      cam.right = 5.5;
      cam.top = 5.5;
      cam.bottom = -2.5;
      cam.near = 6;
      cam.far = 48;
      this.sunLight.position.set(6, 18, 12);
    } else {
      cam.left = -23;
      cam.right = 23;
      cam.top = 19;
      cam.bottom = -2;
      cam.near = 4;
      cam.far = 72;
      this.sunLight.position.set(10, 32, 24);
    }
    cam.updateProjectionMatrix();
  }

  private createRadialGlowTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,255,255,0.7)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createShadowBlobTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  private buildSkyDome(): void {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#070520');
    grad.addColorStop(0.32, '#170f4a');
    grad.addColorStop(0.56, '#43156d');
    grad.addColorStop(0.74, '#83186d');
    grad.addColorStop(0.86, '#281d5c');
    grad.addColorStop(1.0, '#080c24');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const leftWash = ctx.createRadialGradient(110, 165, 10, 110, 165, 175);
    leftWash.addColorStop(0, 'rgba(0, 238, 255, 0.45)');
    leftWash.addColorStop(1, 'rgba(0, 238, 255, 0)');
    ctx.fillStyle = leftWash;
    ctx.fillRect(0, 0, 512, 256);

    const rightWash = ctx.createRadialGradient(400, 165, 10, 400, 165, 175);
    rightWash.addColorStop(0, 'rgba(255, 92, 0, 0.46)');
    rightWash.addColorStop(1, 'rgba(255, 92, 0, 0)');
    ctx.fillStyle = rightWash;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 180; i++) {
      const sx = (i * 97.3) % 512;
      const sy = (i * 43.1) % 120;
      ctx.beginPath();
      ctx.arc(sx, sy, i % 6 === 0 ? 1.6 : 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    const skyTex = new THREE.CanvasTexture(c);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(195, 20, 14),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
      )
    );

    // 67LORD Easter Egg: Giant goofy glowing Replacement Moon
    const mc = document.createElement('canvas');
    mc.width = 256;
    mc.height = 256;
    const mctx = mc.getContext('2d')!;
    const mg = mctx.createRadialGradient(128, 128, 20, 128, 128, 120);
    mg.addColorStop(0, '#fff7cc');
    mg.addColorStop(0.75, '#fde047');
    mg.addColorStop(1, '#f97316');
    mctx.fillStyle = mg;
    mctx.beginPath();
    mctx.arc(128, 128, 118, 0, Math.PI * 2);
    mctx.fill();
    mctx.fillStyle = 'rgba(180, 83, 9, 0.22)';
    mctx.beginPath(); mctx.arc(72, 84, 22, 0, Math.PI * 2); mctx.fill();
    mctx.beginPath(); mctx.arc(185, 165, 26, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = '#1e1b4b';
    mctx.beginPath(); mctx.arc(96, 115, 11, 0, Math.PI * 2); mctx.fill();
    mctx.beginPath(); mctx.arc(160, 115, 11, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#1e1b4b';
    mctx.lineWidth = 8;
    mctx.lineCap = 'round';
    mctx.beginPath(); mctx.moveTo(104, 158); mctx.quadraticCurveTo(128, 148, 152, 160); mctx.stroke();

    const moonSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(mc), transparent: true, fog: false })
    );
    moonSprite.position.set(22, 34, -85);
    moonSprite.scale.set(16, 16, 1);
    this.replacementMoon = moonSprite;
    this.scene.add(moonSprite);
  }

  private setupLighting(): void {
    // Lean 3-light rig (Hemi + Sun + Rim + Ball PointLight): eliminates 6 expensive PointLight shader loops!
    const hemi = new THREE.HemisphereLight('#d8eaff', '#2c174d', 1.45);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight('#fff6e8', 2.45);
    this.sunLight.position.set(10, 32, 24);
    this.sunLight.castShadow = true;
    const shadowRes = this.isMobile ? 512 : 1024;
    this.sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    this.sunLight.shadow.bias = -0.0008;
    this.sunLight.shadow.normalBias = 0.024;
    this.updateShadowFrustum('showcase');
    this.scene.add(this.sunLight);

    const magentaRim = new THREE.DirectionalLight('#ff4fd8', 1.15);
    magentaRim.position.set(-16, 16, -20);
    this.scene.add(magentaRim);
  }

  private createPitchTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d')!;

    const baseGrad = ctx.createLinearGradient(0, 0, 1024, 0);
    baseGrad.addColorStop(0.0, '#043d66');
    baseGrad.addColorStop(0.25, '#0b3b5b');
    baseGrad.addColorStop(0.5, '#19234f');
    baseGrad.addColorStop(0.75, '#471e38');
    baseGrad.addColorStop(1.0, '#6a2312');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Baked blue & orange goal ambient light pools directly on the turf (replaces 2 dynamic PointLights!)
    const leftPool = ctx.createRadialGradient(40, 256, 10, 40, 256, 280);
    leftPool.addColorStop(0, 'rgba(0, 240, 255, 0.34)');
    leftPool.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = leftPool;
    ctx.fillRect(0, 0, 360, 512);

    const rightPool = ctx.createRadialGradient(984, 256, 10, 984, 256, 280);
    rightPool.addColorStop(0, 'rgba(255, 106, 0, 0.34)');
    rightPool.addColorStop(1, 'rgba(255, 106, 0, 0)');
    ctx.fillStyle = rightPool;
    ctx.fillRect(664, 0, 360, 512);

    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.055)' : 'rgba(0, 0, 0, 0.07)';
      ctx.fillRect(i * 64, 0, 64, 512);
    }

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.18)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
    }

    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 12, 512, 10);
    ctx.fillRect(0, 490, 512, 10);
    ctx.fillStyle = '#ff6a00';
    ctx.fillRect(512, 12, 512, 10);
    ctx.fillRect(512, 490, 512, 10);

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.68)';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 106, 150, 300);
    ctx.strokeStyle = 'rgba(255, 115, 0, 0.68)';
    ctx.strokeRect(864, 106, 150, 300);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.font = '900 108px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('67', 512, 260);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(512, 16); ctx.lineTo(512, 496); ctx.stroke();

    ctx.strokeStyle = '#ff2a9d';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(512, 256, 98, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(512, 256, 76, 0, Math.PI * 2); ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private buildArena(): void {
    const hw = ARENA.HALF_W;
    const h = ARENA.HEIGHT;
    const cr = ARENA.CORNER_R;
    const depth = ARENA.DEPTH_Z;
    const halfD = depth * 0.5;

    const floorMat = new THREE.MeshStandardMaterial({
      map: this.createPitchTexture(),
      roughnessMap: createPitchRoughnessTexture(),
      roughness: 1.0,
      metalness: 0.42,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth + 1.5), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Merge all 4 static boost pad bases into 1 draw call!
    const padBases: THREE.BufferGeometry[] = [];
    for (const px of [-15, -7, 7, 15]) {
      const col = px < 0 ? '#00f0ff' : '#ff7b00';
      const baseGeo = new THREE.CylinderGeometry(0.95, 1.15, 0.08, 6);
      baseGeo.translate(px, 0.02, 0);
      padBases.push(baseGeo);

      const padRing = new THREE.Mesh(
        new THREE.RingGeometry(0.58, 0.86, 6),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(col).multiplyScalar(1.6),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.92,
        })
      );
      padRing.rotation.x = -Math.PI / 2;
      padRing.position.set(px, 0.07, 0);
      this.scene.add(padRing);
      this.boostPadRings.push(padRing);
    }
    this.scene.add(
      new THREE.Mesh(
        mergeGeometries(padBases),
        new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.85, roughness: 0.2 })
      )
    );
    padBases.forEach((g) => g.dispose());

    // Ball-reactive Holographic Hex Cage Ceiling
    const ceilMat = createHexCageMaterial('#130b33', '#7c3aed', 0.42, this.hexSharedUniforms);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, h, 0);
    this.scene.add(ceil);

    // Ball-reactive Holographic Hex Cage Curved Corner Ramps
    const cornerSpecs: [number, number, number, string, string][] = [
      [-hw + cr, cr, Math.PI, '#082545', '#00f0ff'],
      [hw - cr, cr, Math.PI * 1.5, '#3b150e', '#ff6a00'],
      [hw - cr, h - cr, 0, '#301038', '#ff2a9d'],
      [-hw + cr, h - cr, Math.PI * 0.5, '#111f4f', '#00f0ff'],
    ];
    for (const [cx, cy, startAng, baseHex, accentHex] of cornerSpecs) {
      const segs = 12;
      const geo = new THREE.BufferGeometry();
      const verts: number[] = [];
      const indices: number[] = [];
      for (let i = 0; i <= segs; i++) {
        const a = startAng + (i / segs) * (Math.PI * 0.5);
        const px = cx + Math.cos(a) * cr;
        const py = cy + Math.sin(a) * cr;
        verts.push(px, py, -halfD, px, py, halfD);
      }
      for (let i = 0; i < segs; i++) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, createHexCageMaterial(baseHex, accentHex, 0.94, this.hexSharedUniforms));
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }

    // Ball-reactive Holographic Hex Cage Side Walls
    const lowerWallH = ARENA.GOAL_BOTTOM - cr;
    const upperWallH = h - cr - ARENA.GOAL_TOP;
    for (const side of [-1, 1]) {
      const wx = side * hw;
      const wMat = createHexCageMaterial(
        side < 0 ? '#09203d' : '#3a1510',
        side < 0 ? '#00f0ff' : '#ff6a00',
        0.95,
        this.hexSharedUniforms
      );
      const wallGeos: THREE.BufferGeometry[] = [];
      if (lowerWallH > 0.05) wallGeos.push(placedBox(0.4, lowerWallH, depth, wx + side * 0.2, cr + lowerWallH * 0.5, 0));
      if (upperWallH > 0.05) wallGeos.push(placedBox(0.4, upperWallH, depth, wx + side * 0.2, ARENA.GOAL_TOP + upperWallH * 0.5, 0));
      if (wallGeos.length > 0) {
        this.scene.add(new THREE.Mesh(mergeGeometries(wallGeos), wMat));
        wallGeos.forEach((g) => g.dispose());
      }
    }

    // Merge all steel structural ribs + LED strips by color (collapses 15 draw calls -> 4!)
    const ribGeos: THREE.BufferGeometry[] = [];
    const blueLedGeos: THREE.BufferGeometry[] = [];
    const orangeLedGeos: THREE.BufferGeometry[] = [];
    const magLedGeos: THREE.BufferGeometry[] = [];
    for (let rx = -16; rx <= 16; rx += 8) {
      ribGeos.push(placedBox(0.45, 0.32, depth + 0.6, rx, h + 0.18, 0));
      ribGeos.push(placedBox(0.36, h, 0.36, rx, h * 0.5, -halfD - 0.25));
      const ledGeo = placedBox(0.16, 0.09, depth, rx, h - 0.02, 0);
      if (rx < 0) blueLedGeos.push(ledGeo);
      else if (rx > 0) orangeLedGeos.push(ledGeo);
      else magLedGeos.push(ledGeo);
    }
    this.scene.add(
      new THREE.Mesh(mergeGeometries(ribGeos), new THREE.MeshStandardMaterial({ color: '#1f2347', metalness: 0.85, roughness: 0.22 }))
    );
    this.scene.add(new THREE.Mesh(mergeGeometries(blueLedGeos), new THREE.MeshBasicMaterial({ color: new THREE.Color('#00f0ff').multiplyScalar(1.65) })));
    this.scene.add(new THREE.Mesh(mergeGeometries(orangeLedGeos), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a00').multiplyScalar(1.65) })));
    this.scene.add(new THREE.Mesh(mergeGeometries(magLedGeos), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a9d').multiplyScalar(1.65) })));
    [...ribGeos, ...blueLedGeos, ...orangeLedGeos, ...magLedGeos].forEach((g) => g.dispose());

    this.blueGoalFieldMat = this.buildGoal(-1, '#00f0ff', depth * 0.82);
    this.orangeGoalFieldMat = this.buildGoal(1, '#ff6a00', depth * 0.82);

    this.buildTubeNeonRim(hw, h, cr, halfD - 0.1);
    this.buildTubeNeonRim(hw, h, cr, -halfD + 0.1);

    this.buildStadiumBackdrop(hw, h, halfD);
    this.build67LordMascots(halfD);
  }

  private build67LordMascots(halfD: number): void {
    // --- 1. GIANT LAVATRICE (Standard PBR material instead of heavy clearcoat Physical!) ---
    const lav = this.lavatriceGroup;
    lav.position.set(-15.5, 4.6, -halfD - 6.0);
    lav.rotation.y = 0.26;

    const whiteGloss = new THREE.MeshStandardMaterial({ color: '#f1f5f9', metalness: 0.22, roughness: 0.2 });
    const chrome = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.16 });
    const darkPanel = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.55, roughness: 0.34 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#00f0ff').multiplyScalar(1.7) });
    const pinkGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a9d').multiplyScalar(1.7) });

    lav.add(new THREE.Mesh(new THREE.BoxGeometry(5.6, 7.2, 4.2), whiteGloss));
    const consoleStrip = new THREE.Mesh(new THREE.BoxGeometry(5.7, 1.3, 4.3), darkPanel);
    consoleStrip.position.set(0, 2.75, 0.05);
    lav.add(consoleStrip);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12), chrome);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 2.75, 2.25);
    lav.add(dial);

    for (const ex of [-1.45, 1.45]) {
      const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.56, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      eyeWhite.position.set(ex, 2.85, 2.22);
      lav.add(eyeWhite);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: '#06b6d4' }));
      pupil.position.set(ex + 0.08, 2.82, 2.66);
      lav.add(pupil);
    }

    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.32, 10, 24), chrome);
    bezel.position.set(0, -0.5, 2.15);
    lav.add(bezel);

    const drum = new THREE.Group();
    drum.position.set(0, -0.5, 2.08);
    const dc = document.createElement('canvas');
    dc.width = 256; dc.height = 256;
    const dctx = dc.getContext('2d')!;
    dctx.fillStyle = '#082f49';
    dctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6; i++) {
      dctx.fillStyle = i % 2 === 0 ? '#00f0ff' : '#ff2a9d';
      dctx.beginPath();
      dctx.moveTo(128, 128);
      dctx.arc(128, 128, 118, (i * Math.PI) / 3, (i * Math.PI) / 3 + 0.55);
      dctx.closePath();
      dctx.fill();
    }
    dctx.fillStyle = '#ffffff';
    dctx.beginPath(); dctx.arc(128, 128, 34, 0, Math.PI * 2); dctx.fill();
    dctx.fillStyle = '#082f49';
    dctx.font = '900 32px system-ui, sans-serif';
    dctx.textAlign = 'center'; dctx.textBaseline = 'middle';
    dctx.fillText('67', 128, 130);

    drum.add(
      new THREE.Mesh(
        new THREE.CircleGeometry(1.82, 24),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(dc) })
      )
    );
    this.lavatriceDrum = drum;
    lav.add(drum);

    lav.add(this.createSponsorBoard('LAVATRICE', '67LORD SPIN KING', '#00f0ff', '#071b33', 6.4, 1.75, 0, 4.9, 0.5));
    this.scene.add(lav);

    // --- 2. GIANT JUDGMENTAL NEW FRIDGE + REBEL BROCCOLI ---
    const fridge = this.fridgeGroup;
    fridge.position.set(15.8, 5.2, -halfD - 6.0);
    fridge.rotation.y = -0.26;

    const steel = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.84, roughness: 0.22 });
    fridge.add(new THREE.Mesh(new THREE.BoxGeometry(4.8, 8.2, 3.6), steel));

    // Merge Fridge dark trims & handles
    const fridgeDarkGeos = [
      placedBox(0.12, 8.0, 0.12, 0, 0, 1.82),
      placedBox(1.2, 1.6, 0.2, -1.25, 0.2, 1.84),
    ];
    fridge.add(new THREE.Mesh(mergeGeometries(fridgeDarkGeos), darkPanel));
    fridgeDarkGeos.forEach((g) => g.dispose());

    const handleGeos = [
      placedBox(0.16, 3.4, 0.25, -0.45, 0.4, 1.95),
      placedBox(0.16, 3.4, 0.25, 0.45, 0.4, 1.95),
    ];
    fridge.add(new THREE.Mesh(mergeGeometries(handleGeos), chrome));
    handleGeos.forEach((g) => g.dispose());

    const dispGlow = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.22), cyanGlow);
    dispGlow.position.set(-1.25, 0.8, 1.86);
    fridge.add(dispGlow);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.2), pinkGlow);
      eye.position.set(side * 1.15, 2.5, 1.86);
      fridge.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.24), darkPanel);
      brow.position.set(side * 1.12, 2.95, 1.9);
      brow.rotation.z = side * -0.22;
      fridge.add(brow);
    }
    fridge.add(this.createSponsorBoard('NEW FRIDGE', 'FRIDGE CIVIL WAR S2', '#ff6a00', '#2b1008', 6.4, 1.75, 0, 5.4, 0.4));
    this.scene.add(fridge);

    const broc = this.broccoliGroup;
    broc.position.set(11.6, 2.6, -halfD - 5.2);
    broc.add(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.58, 1.8, 8),
        new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.6 })
      )
    );
    const puffGeos: THREE.BufferGeometry[] = [];
    for (const [bx, by, bz, br] of [[0, 1.25, 0, 1.15], [-0.75, 1.05, 0.2, 0.75], [0.75, 1.05, 0.2, 0.75], [0, 1.55, 0.3, 0.7]]) {
      const pg = new THREE.IcosahedronGeometry(br, 1);
      pg.translate(bx, by, bz);
      puffGeos.push(pg);
    }
    broc.add(new THREE.Mesh(mergeGeometries(puffGeos), new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.7, flatShading: true })));
    puffGeos.forEach((g) => g.dispose());

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.12, 6, 16), new THREE.MeshBasicMaterial({ color: '#ff2442' }));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.62, 0);
    broc.add(band);
    this.scene.add(broc);

    // --- 3. 67LORD STADIUM SPONSOR BILLBOARDS ---
    this.scene.add(this.createSponsorBoard('67LORD RACING', 'SUBSCRIBE @GREATLORD67', '#ffd000', '#160d33', 10.5, 2.4, -14.5, 15.8, -halfD - 10.5));
    this.scene.add(this.createSponsorBoard('SELF-CHECKOUT', 'UNEXPECTED BANANA?!', '#ff2a9d', '#1c0b2e', 10.5, 2.4, 14.5, 15.8, -halfD - 10.5));
  }

  private createSponsorBoard(
    title: string,
    sub: string,
    accentHex: string,
    bgHex: string,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number
  ): THREE.Mesh {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 502, 118);

    ctx.textAlign = 'center';
    ctx.fillStyle = accentHex;
    ctx.font = '900 50px system-ui, sans-serif';
    ctx.fillText(title, 256, 62);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText(sub, 256, 102);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    mesh.position.set(x, y, z);
    return mesh;
  }

  private buildGoal(side: -1 | 1, colorHex: string, goalZDepth: number): THREE.ShaderMaterial {
    const hw = ARENA.HALF_W;
    const gBot = ARENA.GOAL_BOTTOM;
    const gTop = ARENA.GOAL_TOP;
    const gH = gTop - gBot;
    const gD = ARENA.GOAL_DEPTH;

    const group = new THREE.Group();
    const neonMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 3.2,
      roughness: 0.15,
      metalness: 0.5,
    });
    const darkFrame = new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.88, roughness: 0.2 });

    // Merge all 4 glowing goal posts into 1 draw call!
    const postGeos: THREE.BufferGeometry[] = [];
    const topG = new THREE.CylinderGeometry(0.26, 0.26, goalZDepth, 10);
    topG.rotateX(Math.PI / 2);
    topG.translate(side * hw, gTop, 0);
    postGeos.push(topG);

    const botG = new THREE.CylinderGeometry(0.26, 0.26, goalZDepth, 10);
    botG.rotateX(Math.PI / 2);
    botG.translate(side * hw, gBot, 0);
    postGeos.push(botG);

    for (const pz of [-goalZDepth * 0.5, goalZDepth * 0.5]) {
      const vg = new THREE.CylinderGeometry(0.2, 0.2, gH, 10);
      vg.translate(side * hw, gBot + gH * 0.5, pz);
      postGeos.push(vg);
    }
    group.add(new THREE.Mesh(mergeGeometries(postGeos), neonMat));
    postGeos.forEach((g) => g.dispose());

    // Merge goal floor + roof plates into 1 draw call
    const plateGeos = [
      placedBox(gD, 0.28, goalZDepth, side * (hw + gD * 0.5), gBot - 0.14, 0),
      placedBox(gD, 0.28, goalZDepth, side * (hw + gD * 0.5), gTop + 0.14, 0),
    ];
    group.add(new THREE.Mesh(mergeGeometries(plateGeos), darkFrame));
    plateGeos.forEach((g) => g.dispose());

    // Rippling Honeycomb Energy-Field Goal Nets
    const fieldMat = createGoalFieldMaterial(colorHex);
    const backNet = new THREE.Mesh(new THREE.PlaneGeometry(goalZDepth, gH), fieldMat);
    backNet.rotation.y = Math.PI / 2;
    backNet.position.set(side * (hw + gD), gBot + gH * 0.5, 0);
    group.add(backNet);

    const sideNet = new THREE.Mesh(new THREE.PlaneGeometry(gD, gH), fieldMat);
    sideNet.position.set(side * (hw + gD * 0.5), gBot + gH * 0.5, -goalZDepth * 0.5);
    group.add(sideNet);

    this.scene.add(group);
    return fieldMat;
  }

  private buildTubeNeonRim(hw: number, h: number, cr: number, z: number): void {
    const buildHalf = (side: -1 | 1, colorHex: string) => {
      const pts: THREE.Vector3[] = [];
      const upperPts: THREE.Vector3[] = [];
      if (side < 0) {
        pts.push(new THREE.Vector3(0, 0, z));
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI * 1.5 - (i / 10) * (Math.PI * 0.5);
          pts.push(new THREE.Vector3(-hw + cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, z));
        }
        pts.push(new THREE.Vector3(-hw, ARENA.GOAL_BOTTOM, z));
        upperPts.push(new THREE.Vector3(-hw, ARENA.GOAL_TOP, z));
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI - (i / 10) * (Math.PI * 0.5);
          upperPts.push(new THREE.Vector3(-hw + cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, z));
        }
        upperPts.push(new THREE.Vector3(0, h, z));
      } else {
        pts.push(new THREE.Vector3(0, 0, z));
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI * 1.5 + (i / 10) * (Math.PI * 0.5);
          pts.push(new THREE.Vector3(hw - cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, z));
        }
        pts.push(new THREE.Vector3(hw, ARENA.GOAL_BOTTOM, z));
        upperPts.push(new THREE.Vector3(hw, ARENA.GOAL_TOP, z));
        for (let i = 0; i <= 10; i++) {
          const a = (i / 10) * (Math.PI * 0.5);
          upperPts.push(new THREE.Vector3(hw - cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, z));
        }
        upperPts.push(new THREE.Vector3(0, h, z));
      }
      // Merge upper + lower rim tubes into 1 draw call per side!
      const g1 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.12, 6, false);
      const g2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upperPts), 22, 0.12, 6, false);
      this.scene.add(
        new THREE.Mesh(mergeGeometries([g1, g2]), new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex).multiplyScalar(1.75) }))
      );
      g1.dispose();
      g2.dispose();
    };
    buildHalf(-1, '#00f0ff');
    buildHalf(1, '#ff6a00');
  }

  /**
   * Static-merged Stadium Backdrop: collapses ~70 stadium/skyline meshes into 6 draw calls!
   */
  private buildStadiumBackdrop(hw: number, h: number, halfD: number): void {
    const stadium = new THREE.Group();

    const standMat = new THREE.MeshStandardMaterial({ color: '#131338', roughness: 0.5, metalness: 0.52 });
    const blueStripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#00f0ff').multiplyScalar(1.6) });
    const orangeStripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a00').multiplyScalar(1.6) });
    const magentaStripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a9d').multiplyScalar(1.6) });
    const pylonMat = new THREE.MeshStandardMaterial({ color: '#1e1b4b', metalness: 0.8, roughness: 0.25 });
    const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#f0f9ff').multiplyScalar(1.8) });

    const standGeos: THREE.BufferGeometry[] = [];
    const blueGeos: THREE.BufferGeometry[] = [];
    const orangeGeos: THREE.BufferGeometry[] = [];
    const magentaGeos: THREE.BufferGeometry[] = [];
    const pylonGeos: THREE.BufferGeometry[] = [];
    const lampGeos: THREE.BufferGeometry[] = [];

    for (let tier = 0; tier < 4; tier++) {
      const y = 2.2 + tier * 4.4;
      const z = -halfD - 9.5 - tier * 4.2;
      standGeos.push(placedBox(hw * 2.9, 1.5, 2.8, 0, y, z));

      const leftGeo = placedBox(hw * 1.42, 0.24, 0.24, -hw * 0.72, y + 0.76, z + 1.45);
      if (tier % 2 === 0) blueGeos.push(leftGeo);
      else magentaGeos.push(leftGeo);

      orangeGeos.push(placedBox(hw * 1.42, 0.24, 0.24, hw * 0.72, y + 0.76, z + 1.45));
    }

    // Merge all 19 cyberpunk skyline towers & neon caps into the same batched meshes!
    for (let i = -9; i <= 9; i++) {
      const th = 16 + ((Math.abs(i * 37) % 21) * 1.45);
      const tw = 3.2 + (Math.abs(i * 13) % 4);
      const tx = i * 6.8;
      const tz = -halfD - 40 - (Math.abs(i) % 3) * 7;
      standGeos.push(placedBox(tw, th, 4, tx, th * 0.5 - 4, tz));

      const capGeo = placedBox(tw * 0.85, 0.4, 0.4, tx, th - 4.2, tz + 2.1);
      if (i % 3 === 0) magentaGeos.push(capGeo);
      else if (i < 0) blueGeos.push(capGeo);
      else orangeGeos.push(capGeo);
    }

    // Merge floodlight poles & lamps
    const beamGeo = new THREE.ConeGeometry(8.8, 36, 12, 1, true);
    beamGeo.translate(0, -18, 0);

    for (const sx of [-26, -12, 12, 26]) {
      pylonGeos.push(placedBox(0.95, 31, 0.95, sx, 15.5, -halfD - 20));
      lampGeos.push(placedBox(4.4, 1.3, 0.7, sx, 30.2, -halfD - 19.3));

      const flare = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: sx < 0 ? '#00f0ff' : '#ff8c42',
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      flare.position.set(sx, 30.2, -halfD - 18.6);
      flare.scale.set(12, 6.5, 1);
      stadium.add(flare);

      const beam = new THREE.Mesh(
        beamGeo,
        new THREE.MeshBasicMaterial({
          color: sx < 0 ? '#00f0ff' : '#ff55aa',
          transparent: true,
          opacity: 0.062,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      beam.position.set(sx, 30.0, -halfD - 19.0);
      beam.rotation.x = 0.34;
      beam.rotation.z = sx < 0 ? -0.25 : 0.25;
      stadium.add(beam);
      this.spotlights.push(beam);
    }

    stadium.add(new THREE.Mesh(mergeGeometries(standGeos), standMat));
    stadium.add(new THREE.Mesh(mergeGeometries(blueGeos), blueStripMat));
    stadium.add(new THREE.Mesh(mergeGeometries(orangeGeos), orangeStripMat));
    stadium.add(new THREE.Mesh(mergeGeometries(magentaGeos), magentaStripMat));
    stadium.add(new THREE.Mesh(mergeGeometries(pylonGeos), pylonMat));
    stadium.add(new THREE.Mesh(mergeGeometries(lampGeos), lampMat));
    [...standGeos, ...blueGeos, ...orangeGeos, ...magentaGeos, ...pylonGeos, ...lampGeos].forEach((g) => g.dispose());

    // Instanced Stadium Crowd (1 draw call, updated at 30 Hz)
    const crowdGeo = new THREE.SphereGeometry(0.26, 6, 5);
    const crowdMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    this.crowdMesh = new THREE.InstancedMesh(crowdGeo, crowdMat, CROWD_COUNT);
    for (let i = 0; i < CROWD_COUNT; i++) {
      const tier = i % 4;
      const x = ((i * 19.37) % (hw * 2.6)) - hw * 1.3;
      const y = 3.25 + tier * 4.4 + (i % 3) * 0.16;
      const z = -halfD - 8.8 - tier * 4.2;
      const isBlue = x < 0;
      const col = new THREE.Color(
        i % 7 === 0 ? '#ff2a9d' : isBlue ? (i % 2 === 0 ? '#00f0ff' : '#38bdf8') : i % 2 === 0 ? '#ff6a00' : '#ffd000'
      );
      this.crowdBasePos.push({ x, y, z, phase: i * 0.73 });
      this.dummy.position.set(x, y, z);
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      this.crowdMesh.setMatrixAt(i, this.dummy.matrix);
      this.crowdMesh.setColorAt(i, col);
    }
    stadium.add(this.crowdMesh);

    // Live 3D Jumbotron
    this.jumbotronCanvas = document.createElement('canvas');
    this.jumbotronCanvas.width = 512;
    this.jumbotronCanvas.height = 192;
    this.jumbotronCtx = this.jumbotronCanvas.getContext('2d')!;
    this.jumbotronTex = new THREE.CanvasTexture(this.jumbotronCanvas);
    this.jumbotronTex.colorSpace = THREE.SRGBColorSpace;
    this.updateJumbotron(0, 0, '67LORD ARENA');

    const jumboFrame = new THREE.Mesh(
      new THREE.BoxGeometry(17.8, 7.0, 0.8),
      new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.88, roughness: 0.18 })
    );
    jumboFrame.position.set(0, h * 0.62, -halfD - 12.6);
    stadium.add(jumboFrame);

    const jumboScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(16.8, 6.1),
      new THREE.MeshBasicMaterial({ map: this.jumbotronTex })
    );
    jumboScreen.position.set(0, h * 0.62, -halfD - 12.15);
    stadium.add(jumboScreen);

    this.scene.add(stadium);
  }

  private updateJumbotron(blue: number, orange: number, subtitle: string): void {
    const key = `${blue}-${orange}-${subtitle}`;
    if (key === this.lastJumbotronKey) return;
    this.lastJumbotronKey = key;

    const ctx = this.jumbotronCtx;
    ctx.fillStyle = '#090722';
    ctx.fillRect(0, 0, 512, 192);

    const bGrad = ctx.createLinearGradient(0, 0, 235, 0);
    bGrad.addColorStop(0, 'rgba(0, 240, 255, 0.55)');
    bGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = bGrad;
    ctx.fillRect(0, 0, 240, 192);

    const oGrad = ctx.createLinearGradient(272, 0, 512, 0);
    oGrad.addColorStop(0, 'rgba(255, 106, 0, 0)');
    oGrad.addColorStop(1, 'rgba(255, 106, 0, 0.55)');
    ctx.fillStyle = oGrad;
    ctx.fillRect(272, 0, 240, 192);

    ctx.strokeStyle = '#ff2a9d';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 184);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.font = '900 22px system-ui, sans-serif';
    ctx.fillText(subtitle, 256, 38);

    ctx.fillStyle = '#00f0ff';
    ctx.font = '900 96px system-ui, sans-serif';
    ctx.fillText(String(blue), 132, 142);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 58px system-ui, sans-serif';
    ctx.fillText(':', 256, 132);

    ctx.fillStyle = '#ff7b1a';
    ctx.font = '900 96px system-ui, sans-serif';
    ctx.fillText(String(orange), 380, 142);

    this.jumbotronTex.needsUpdate = true;
  }

  private buildShowcaseTurntable(): void {
    const { map, roughnessMap } = createTurntableTextures();

    const sideMat = new THREE.MeshStandardMaterial({ color: '#10122c', metalness: 0.85, roughness: 0.28 });
    const topMat = new THREE.MeshStandardMaterial({
      map,
      roughnessMap,
      roughness: 1.0,
      metalness: 0.74,
    });
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.75, 0.28, 40),
      [sideMat, topMat, sideMat]
    );
    pad.position.set(0, 0.14, 0);
    pad.receiveShadow = true;
    this.showcaseGroup.add(pad);

    this.showcaseRingMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#00f0ff').multiplyScalar(1.85) });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.32, 0.08, 10, 56), this.showcaseRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.29, 0);
    this.showcaseGroup.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.028, 8, 44),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a9d').multiplyScalar(1.5) })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.set(0, 0.285, 0);
    this.showcaseGroup.add(innerRing);

    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: '#ff2a9d',
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.03;
    this.showcaseGroup.add(halo);

    // Sweeping garage key light (only enabled in showcase mode so match stays ultra fast!)
    this.showcaseKeyLight = new THREE.PointLight('#7dd3fc', 24, 16, 1.4);
    this.showcaseKeyLight.position.set(4.2, 4.4, 4.5);
    this.showcaseGroup.add(this.showcaseKeyLight);
  }

  private createShadowBlob(radius: number): THREE.Mesh {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({ map: this.sharedShadowBlobTex, transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.035;
    return mesh;
  }

  private attachBallModel(): void {
    if (!this.ballTemplate) return;
    this.ballMeshGroup.clear();
    this.ballRing = null;
    const clone = this.ballTemplate.clone(true);
    clone.scale.setScalar(PHYSICS.BALL_RADIUS);
    clone.traverse((child) => {
      if (child.name.toLowerCase().includes('ring') || child.name.toLowerCase().includes('torus')) {
        this.ballRing = child;
      }
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        m.castShadow = true;
        const upgrade = (orig: THREE.Material): THREE.Material => {
          const mat = orig.clone() as THREE.MeshStandardMaterial;
          if (mat.name.includes('BallGlow')) {
            mat.emissiveIntensity = 2.4;
            this.ballCoreMat = mat;
            return mat;
          }
          const isDark = mat.name.includes('Dark');
          return new THREE.MeshStandardMaterial({
            color: isDark ? '#14192b' : '#e4edf8',
            metalness: isDark ? 0.84 : 0.72,
            roughness: isDark ? 0.24 : 0.16,
            flatShading: false,
          });
        };
        if (Array.isArray(m.material)) {
          m.material = m.material.map(upgrade);
        } else if (m.material) {
          m.material = upgrade(m.material);
        }
      }
    });
    this.ballMeshGroup.add(clone);
  }

  /**
   * Lazy on-demand vehicle loader returning a deduplicated Promise per modelId.
   */
  loadCarModel(modelId: string): Promise<void> {
    if (this.carTemplates.has(modelId)) return Promise.resolve();
    const inflight = this.loadingPromises.get(modelId);
    if (inflight) return inflight;

    const p = new Promise<void>((resolve) => {
      this.loader.load(
        `models/${modelId}.glb?v=7`,
        (gltf) => {
          gltf.scene.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(gltf.scene);
          const minY = Number.isFinite(box.min.y) ? box.min.y : 0;
          this.carTemplates.set(modelId, { scene: gltf.scene, minY });
          this.loadingPromises.delete(modelId);

          if (this.showcaseCarVisual && this.showcaseCarVisual.modelId === modelId) {
            this.mountCarModel(
              this.showcaseCarVisual,
              modelId,
              this.showcaseCarVisual.paintHex,
              this.showcaseCarVisual.boostHex,
              this.showcaseCarVisual.wrapId
            );
          }
          for (const vis of this.carVisuals.values()) {
            if (vis.modelId === modelId) {
              this.mountCarModel(vis, modelId, vis.paintHex, vis.boostHex, vis.wrapId);
            }
          }
          resolve();
        },
        undefined,
        () => {
          this.loadingPromises.delete(modelId);
          resolve();
        }
      );
    });
    this.loadingPromises.set(modelId, p);
    return p;
  }

  private createCarVisual(name: string, team: Team, cosmetics: CarCosmetics, addShadow = true, isMe = false): CarVisual {
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    const modelOffset = new THREE.Group();
    modelOffset.position.y = -PHYSICS.CAR_GROUND_R;
    bodyPivot.add(modelOffset);
    root.add(bodyPivot);

    const flameMat = createBoostPlumeMaterial(cosmetics.boostColor, this.sharedTime);

    const flameOuterL = new THREE.Mesh(this.sharedPlumeGeo, flameMat);
    flameOuterL.position.set(-1.24, 0.42, 0.24);
    flameOuterL.visible = false;
    modelOffset.add(flameOuterL);

    const flameOuterR = new THREE.Mesh(this.sharedPlumeGeo, flameMat);
    flameOuterR.position.set(-1.24, 0.42, -0.24);
    flameOuterR.visible = false;
    modelOffset.add(flameOuterR);

    // Zero-PointLight additive exhaust glow pool (replaces per-car dynamic PointLight for ~40% faster 2v2 shaders!)
    const boostGlowFloor = new THREE.Mesh(
      this.sharedUnderglowGeo,
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: new THREE.Color(cosmetics.boostColor).multiplyScalar(1.4),
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    boostGlowFloor.rotation.x = -Math.PI / 2;
    boostGlowFloor.position.set(-1.45, 0.06, 0);
    boostGlowFloor.scale.set(1.3, 1.3, 1);
    boostGlowFloor.visible = false;
    modelOffset.add(boostGlowFloor);

    // 3D Tapered Boost Ribbon Trail behind each car
    const boostRibbonGeo = new THREE.BufferGeometry();
    const rPos = new Float32Array(CAR_TRAIL_SEGMENTS * 2 * 3);
    const rIdx: number[] = [];
    for (let i = 0; i < CAR_TRAIL_SEGMENTS - 1; i++) {
      const a = i * 2;
      rIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    boostRibbonGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
    boostRibbonGeo.setIndex(rIdx);
    const boostRibbonMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(cosmetics.boostColor).multiplyScalar(1.4),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const boostRibbonMesh = new THREE.Mesh(boostRibbonGeo, boostRibbonMat);
    boostRibbonMesh.frustumCulled = false;
    if (addShadow) this.scene.add(boostRibbonMesh);

    const underglow = new THREE.Mesh(
      this.sharedUnderglowGeo,
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: cosmetics.paintHex,
        transparent: true,
        opacity: 0.46,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.04;
    modelOffset.add(underglow);

    const flipRing = new THREE.Mesh(
      this.sharedFlipRingGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(team === 'blue' ? '#00f0ff' : '#ff8c00').multiplyScalar(1.5),
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    flipRing.rotation.x = -Math.PI / 2;
    flipRing.position.y = 0.05;
    modelOffset.add(flipRing);

    const sonicCone = new THREE.Mesh(
      this.sharedSonicGeo,
      new THREE.MeshBasicMaterial({
        color: '#e0f2fe',
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sonicCone.position.set(0.6, 0.48, 0);
    sonicCone.visible = false;
    modelOffset.add(sonicCone);

    const shadowBlob = this.createShadowBlob(1.4);
    if (addShadow) this.scene.add(shadowBlob);

    const nameSprite = this.createNameplate(name, team, isMe);
    const noseArrow = isMe ? this.createNoseArrow(team) : null;
    if (noseArrow) root.add(noseArrow);
    if (addShadow) this.scene.add(nameSprite);

    const vis: CarVisual = {
      root,
      bodyPivot,
      modelOffset,
      modelRoot: null,
      clonedMaterials: [],
      modelId: cosmetics.modelId,
      paintHex: cosmetics.paintHex,
      boostHex: cosmetics.boostColor,
      wrapId: cosmetics.wrapId ?? '67lord',
      wheelFront: null,
      wheelBack: null,
      legsA: null,
      legsB: null,
      thrusterMat: null,
      flameOuterL,
      flameOuterR,
      flameMat,
      boostGlowFloor,
      boostRibbonMesh,
      boostRibbonGeo,
      boostRibbonMat,
      boostRibbonXY: new Float32Array(CAR_TRAIL_SEGMENTS * 2),
      boostRibbonActive: 0,
      underglow,
      flipRing,
      sonicCone,
      shadowBlob,
      nameSprite,
      noseArrow,
      cachedName: name,
    };

    this.mountCarModel(vis, cosmetics.modelId, cosmetics.paintHex, cosmetics.boostColor, vis.wrapId);
    return vis;
  }

  private disposeCarVisual(vis: CarVisual): void {
    for (const m of vis.clonedMaterials) m.dispose();
    vis.clonedMaterials.length = 0;
    vis.flameMat.dispose();
    vis.boostRibbonGeo.dispose();
    vis.boostRibbonMat.dispose();
    (vis.boostGlowFloor.material as THREE.Material).dispose();
    (vis.underglow.material as THREE.Material).dispose();
    (vis.flipRing.material as THREE.Material).dispose();
    (vis.sonicCone.material as THREE.Material).dispose();
    vis.shadowBlob.geometry.dispose();
    (vis.shadowBlob.material as THREE.Material).dispose();
    if (vis.noseArrow) {
      vis.noseArrow.geometry.dispose();
      (vis.noseArrow.material as THREE.Material).dispose();
    }
    const nMat = vis.nameSprite.material as THREE.SpriteMaterial;
    nMat.map?.dispose();
    nMat.dispose();
  }

  /** Points the way the player's own car is facing, which is hard to see on a small screen. */
  private createNoseArrow(team: Team): THREE.Mesh {
    const shape = new THREE.Shape([new THREE.Vector2(0, 0.62), new THREE.Vector2(1.0, 0), new THREE.Vector2(0, -0.62), new THREE.Vector2(0.28, 0)]);
    const arrow = new THREE.Mesh(
      new THREE.ShapeGeometry(shape),
      new THREE.MeshBasicMaterial({
        color: team === 'blue' ? '#7df3ff' : '#ffc48a',
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthTest: false,
        fog: false,
      })
    );
    arrow.position.set(2.1, 0, 0);
    arrow.renderOrder = 6;
    return arrow;
  }

  private createNameplate(name: string, team: Team, isMe = false): THREE.Sprite {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(16, 0, 240, 0);
    if (team === 'blue') {
      grad.addColorStop(0, 'rgba(0, 240, 255, 0.94)');
      grad.addColorStop(1, 'rgba(59, 130, 246, 0.94)');
    } else {
      grad.addColorStop(0, 'rgba(255, 106, 0, 0.94)');
      grad.addColorStop(1, 'rgba(255, 42, 157, 0.94)');
    }
    ctx.fillStyle = isMe ? 'rgba(4, 10, 28, 0.9)' : grad;
    ctx.beginPath();
    ctx.roundRect(16, 14, 224, 36, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#050816';
    ctx.font = '900 21px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (isMe) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px system-ui, sans-serif';
      ctx.fillText('YOU', 128, 34);
      ctx.beginPath();
      ctx.moveTo(114, 49);
      ctx.lineTo(142, 49);
      ctx.lineTo(128, 63);
      ctx.fill();
    } else {
      ctx.fillText(name.slice(0, 14).toUpperCase(), 128, 33);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sprite.scale.set(3.0, 0.74, 1).multiplyScalar(isMe ? 1.5 : 1);
    return sprite;
  }

  private mountCarModel(vis: CarVisual, modelId: string, paintHex: string, boostHex: string, wrapId: string): void {
    vis.modelId = modelId;
    vis.paintHex = paintHex;
    vis.boostHex = boostHex;
    vis.wrapId = wrapId;

    // Cleanly dispose previously cloned GPU materials (fixes Garage swap memory leak!)
    for (const m of vis.clonedMaterials) m.dispose();
    vis.clonedMaterials.length = 0;

    if (vis.modelRoot) {
      vis.modelOffset.remove(vis.modelRoot);
      vis.modelRoot = null;
      vis.wheelFront = null;
      vis.wheelBack = null;
      vis.legsA = null;
      vis.legsB = null;
      vis.thrusterMat = null;
    }

    const entry = this.carTemplates.get(modelId);
    if (!entry) {
      void this.loadCarModel(modelId);
      const fbMat = new THREE.MeshStandardMaterial({ color: paintHex, metalness: 0.65, roughness: 0.22 });
      vis.clonedMaterials.push(fbMat);
      const fallback = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.7, 1.15), fbMat);
      fallback.position.y = 0.45;
      vis.modelRoot = fallback;
      vis.modelOffset.add(fallback);
      return;
    }

    vis.modelOffset.position.y = -PHYSICS.CAR_GROUND_R - entry.minY;

    const flameY = modelId === 'mega-hummer' || modelId === 'hex-crawler' ? 0.68 : 0.36;
    vis.flameOuterL.position.y = flameY;
    vis.flameOuterR.position.y = flameY;

    const clone = entry.scene.clone(true);
    const paintColor = new THREE.Color(paintHex);
    const boostColor = new THREE.Color(boostHex);
    const wrapMaps = getCarWrapMaps(wrapId, paintHex);

    clone.traverse((child) => {
      if (child.name.includes('wheel_front')) vis.wheelFront = child;
      if (child.name.includes('wheel_back')) vis.wheelBack = child;
      if (child.name.includes('legs_a')) vis.legsA = child;
      if (child.name.includes('legs_b')) vis.legsB = child;

      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const hasAO = Boolean(mesh.geometry.attributes.color);

        const applyMat = (orig: THREE.Material): THREE.Material => {
          const std = orig as THREE.MeshStandardMaterial;
          let out: THREE.Material;
          if (std.name.includes('CarPaint_Primary')) {
            out = new THREE.MeshPhysicalMaterial({
              name: std.name,
              color: wrapMaps ? new THREE.Color('#ffffff') : paintColor,
              map: wrapMaps ? wrapMaps.map : null,
              roughnessMap: wrapMaps ? wrapMaps.roughnessMap : null,
              metalness: wrapMaps ? 0.42 : 0.56,
              roughness: wrapMaps ? 1.0 : 0.24,
              clearcoat: this.isMobile ? 0.55 : 0.85,
              clearcoatRoughness: 0.16,
              vertexColors: hasAO,
              flatShading: false,
            });
          } else if (std.name.includes('CarGlass')) {
            out = new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#070b14'),
              metalness: 0.14,
              roughness: 0.08,
              flatShading: false,
            });
          } else if (std.name.includes('CarTrim_Dark')) {
            out = new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#141926'),
              metalness: 0.35,
              roughness: 0.52,
              vertexColors: hasAO,
              flatShading: false,
            });
          } else if (std.name.includes('CarPaint_Accent')) {
            out = new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#273248'),
              metalness: 0.72,
              roughness: 0.28,
              vertexColors: hasAO,
              flatShading: false,
            });
          } else if (std.name.includes('CarTire')) {
            out = new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#141720'),
              metalness: 0.04,
              roughness: 0.86,
              vertexColors: hasAO,
              flatShading: false,
            });
          } else if (std.name.includes('CarRim')) {
            out = new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#dce3ee'),
              metalness: 0.9,
              roughness: 0.18,
              vertexColors: hasAO,
              flatShading: false,
            });
          } else if (std.name.includes('CarHeadlight')) {
            const m = std.clone();
            m.emissive.set('#f8fafc');
            m.emissiveIntensity = 1.45;
            out = m;
          } else if (std.name.includes('CarTaillight')) {
            const m = std.clone();
            m.emissive.set('#ff1a3c');
            m.emissiveIntensity = 1.85;
            out = m;
          } else if (std.name.includes('CarThrusterGlow')) {
            const m = std.clone();
            m.color.copy(boostColor);
            m.emissive.copy(boostColor);
            m.emissiveIntensity = 2.8;
            vis.thrusterMat = m;
            out = m;
          } else {
            out = std.clone();
          }
          vis.clonedMaterials.push(out);
          return out;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(applyMat);
        } else if (mesh.material) {
          mesh.material = applyMat(mesh.material);
        }
      }
    });

    vis.flameMat.uniforms.uColor.value.copy(boostColor);
    vis.boostRibbonMat.color.copy(boostColor).multiplyScalar(1.4);
    (vis.boostGlowFloor.material as THREE.MeshBasicMaterial).color.copy(boostColor).multiplyScalar(1.4);
    (vis.underglow.material as THREE.MeshBasicMaterial).color.copy(paintColor);

    vis.modelRoot = clone;
    vis.modelOffset.add(clone);
  }

  setMode(mode: 'showcase' | 'match', cosmetics?: CarCosmetics): void {
    this.mode = mode;
    this.updateShadowFrustum(mode);
    this.showcaseGroup.visible = mode === 'showcase';
    if (this.showcaseKeyLight) this.showcaseKeyLight.visible = mode === 'showcase';
    this.ballRoot.visible = mode === 'match';
    this.ballShadow.visible = mode === 'match';
    this.ballTrailMesh.visible = mode === 'match';
    if (mode === 'showcase') {
      this.ballTrailInit = false;
      this.speedLinesMesh.visible = false;
      this.speedLineIntensity = 0;
      this.currentFov = 42;
      this.camera.fov = 42;
      this.camera.updateProjectionMatrix();
    }

    for (const vis of this.carVisuals.values()) {
      vis.root.visible = mode === 'match';
      vis.shadowBlob.visible = mode === 'match';
      vis.nameSprite.visible = mode === 'match';
      vis.boostRibbonMesh.visible = mode === 'match';
    }

    if (mode === 'showcase' && cosmetics) {
      this.updateShowcaseCar(cosmetics);
    }
  }

  updateShowcaseCar(cosmetics: CarCosmetics): void {
    const scale = 1.38;
    const exactY = 0.28 + PHYSICS.CAR_GROUND_R * scale;
    const wrapId = cosmetics.wrapId ?? '67lord';

    if (!this.showcaseCarVisual) {
      this.showcaseCarVisual = this.createCarVisual('SHOWCASE', 'blue', cosmetics, false);
      this.showcaseCarVisual.flipRing.visible = false;
      this.showcaseCarVisual.root.position.set(0, exactY, 0);
      this.showcaseCarVisual.root.scale.setScalar(scale);
      this.showcaseGroup.add(this.showcaseCarVisual.root);
    } else if (
      this.showcaseCarVisual.modelId !== cosmetics.modelId ||
      this.showcaseCarVisual.paintHex !== cosmetics.paintHex ||
      this.showcaseCarVisual.boostHex !== cosmetics.boostColor ||
      this.showcaseCarVisual.wrapId !== wrapId
    ) {
      this.showcaseCarVisual.root.position.y = exactY;
      this.mountCarModel(this.showcaseCarVisual, cosmetics.modelId, cosmetics.paintHex, cosmetics.boostColor, wrapId);
    }
    if (this.showcaseRingMat) {
      this.showcaseRingMat.color.set(cosmetics.paintHex).multiplyScalar(1.85);
    }
  }

  public isInReplay(): { active: boolean; scorer: string } {
    return { active: this.replayActive, scorer: this.replayScorerLabel };
  }

  public previewGoalExplosion(style: string): void {
    this.triggerThemedGoalExplosion(0, 1.5, 0, style, 'blue');
  }

  private triggerThemedGoalExplosion(x: number, y: number, z: number, style: string, team?: Team): void {
    if (style === 'lavatrice') {
      // Lavatrice Suds: floating cyan & pearl-white soap bubbles rising upward!
      this.spawnShockwave(x, y, z, '#00f0ff', 20.0, 0.9);
      this.spawnShockwave(x, y, z, '#e0f2fe', 13.5, 0.65);
      this.spawnBurst(x, y, z, '#00f0ff', 95, 22, 1.0, 4.8);
      this.spawnBurst(x, y, z, '#ffffff', 75, 16, 1.0, 6.2);
    } else if (style === 'bananas') {
      // Self-Checkout Banana Alert: golden banana arcs + red security strobe!
      this.spawnShockwave(x, y, z, '#ffd000', 21.0, 0.88);
      this.spawnShockwave(x, y, z, '#ff2442', 14.0, 0.58);
      this.spawnBurst(x, y, z, '#ffd000', 110, 27, 2.8, -14.0);
      this.spawnBurst(x, y, z, '#ff2442', 65, 21, 3.2, -10.0);
    } else if (style === 'fridge') {
      // Cryo Broccoli Blast: icy frost shards + Rebel Broccoli neon green!
      this.spawnShockwave(x, y, z, '#bae6fd', 19.5, 0.9);
      this.spawnShockwave(x, y, z, '#39ff14', 13.0, 0.65);
      this.spawnBurst(x, y, z, '#e0f2fe', 90, 24, 3.4, -7.0);
      this.spawnBurst(x, y, z, '#39ff14', 85, 22, 2.4, -12.0);
    } else {
      // Cyber 67 Triple Shockwave
      const primary = team === 'orange' ? '#ff6a00' : '#00f0ff';
      const secondary = team === 'orange' ? '#ffd000' : '#ff2a9d';
      this.spawnShockwave(x, y, z, primary, 21.0, 0.92);
      this.spawnShockwave(x, y, z, secondary, 14.5, 0.68);
      this.spawnShockwave(x, y, z, '#ffd000', 9.0, 0.45);
      this.spawnBurst(x, y, z, primary, 110, 28, 3.4, -12.0);
      this.spawnBurst(x, y, z, secondary, 80, 22, 3.0, -12.0);
    }
  }

  handleEvents(events: GameEvent[]): void {
    for (const evt of events) {
      if (evt.type === 'hit' && evt.x !== undefined && evt.y !== undefined) {
        const col =
          evt.shotType === 'gold'
            ? '#ffd000'
            : evt.shotType === 'purple'
            ? '#c084fc'
            : evt.shotType === 'red'
            ? '#ff2a9d'
            : evt.team === 'blue'
            ? '#00f0ff'
            : '#ff7b00';
        const count = evt.shotType && evt.shotType !== 'normal' ? 36 : 16;
        this.spawnBurst(evt.x, evt.y, 0, col, count, 13 + (evt.power ?? 0.5) * 12, 2.8);
        if (evt.shotType && evt.shotType !== 'normal') {
          this.spawnShockwave(evt.x, evt.y, 0, col, 5.8, 0.36);
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.5);
          this.crowdExcitement = Math.max(this.crowdExcitement, 0.55);
        } else {
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.16 * (evt.power ?? 0.5));
        }
      } else if (evt.type === 'flip_reset' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnShockwave(evt.x, evt.y, 0, '#00f5ff', 3.8, 0.34);
        this.spawnBurst(evt.x, evt.y, 0, '#00f5ff', 22, 11, 2.6);
      } else if (evt.type === 'callout' && evt.x !== undefined && evt.y !== undefined) {
        const col = evt.callout === 'EPIC SAVE' || evt.callout === 'SAVE' ? '#39ff14' : '#38bdf8';
        this.spawnShockwave(evt.x, evt.y, 0, col, 4.6, 0.38);
        this.crowdExcitement = Math.max(this.crowdExcitement, 0.65);
      } else if (evt.type === 'demo' && evt.x !== undefined && evt.y !== undefined) {
        // Supersonic Demolition BOOM!
        this.spawnShockwave(evt.x, evt.y, 0, '#ff6a00', 8.5, 0.52);
        this.spawnShockwave(evt.x, evt.y, 0, '#ff2442', 5.2, 0.36);
        this.spawnBurst(evt.x, evt.y, 0, '#ff6a00', 55, 22, 3.2, -9.0);
        this.spawnBurst(evt.x, evt.y, 0, '#ffd000', 40, 18, 2.6, -6.0);
        this.shakeIntensity = Math.max(this.shakeIntensity, 1.15);
        this.crowdExcitement = Math.max(this.crowdExcitement, 0.85);
      } else if (evt.type === 'dodge' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnBurst(evt.x, evt.y, 0, '#ffffff', 12, 8, 2.2);
      } else if (evt.type === 'goal' && evt.x !== undefined && evt.y !== undefined) {
        this.triggerThemedGoalExplosion(evt.x, evt.y, 0, evt.explosionStyle ?? 'cyber67', evt.team);
        this.shakeIntensity = 1.6;
        this.crowdExcitement = 1.0;
        this.replayScorerLabel = evt.playerName || '';

        const hitNet = evt.x < 0 ? this.blueGoalFieldMat : this.orangeGoalFieldMat;
        hitNet.uniforms.uImpactPos.value.set(evt.x, evt.y, 0);
        hitNet.uniforms.uImpactAge.value = 0.0;
      }
    }
  }

  private spawnBurst(x: number, y: number, z: number, hex: string, count: number, speed: number, stretch = 2.4, gravity = -12.0): void {
    const col = this.tmpColor.set(hex);
    let spawned = 0;
    for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
      const p = this.particles[i];
      if (!p.active) {
        p.active = true;
        p.x = x; p.y = y; p.z = z;
        const a = Math.random() * Math.PI * 2;
        const el = (Math.random() - 0.5) * 1.15;
        const sp = speed * (0.35 + Math.random() * 0.78);
        p.vx = Math.cos(a) * Math.cos(el) * sp;
        p.vy = Math.sin(a) * Math.cos(el) * sp;
        p.vz = Math.sin(el) * sp * 0.7;
        p.maxLife = 0.28 + Math.random() * 0.5;
        p.life = p.maxLife;
        p.size = 0.68 + Math.random() * 1.15;
        p.r = Math.min(2.2, col.r * 1.55);
        p.g = Math.min(2.2, col.g * 1.55);
        p.b = Math.min(2.2, col.b * 1.55);
        p.gravity = gravity;
        p.stretch = stretch;
        spawned++;
      }
    }
  }

  private spawnBoostParticle(car: CarState): void {
    const col = this.tmpColor.set(car.cosmetics.boostColor);
    const backX = -Math.cos(car.angle) * 1.35;
    const backY = -Math.sin(car.angle) * 1.35;
    for (let k = 0; k < 2; k++) {
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const p = this.particles[i];
        if (!p.active) {
          p.active = true;
          p.x = car.x + backX + (Math.random() - 0.5) * 0.16;
          p.y = car.y + backY + (Math.random() - 0.5) * 0.16;
          p.z = (k === 0 ? 0.24 : -0.24) + (Math.random() - 0.5) * 0.1;
          p.vx = car.vx * 0.2 + backX * (7.5 + Math.random() * 6.0) + (Math.random() - 0.5) * 1.6;
          p.vy = car.vy * 0.2 + backY * (7.5 + Math.random() * 6.0) + (Math.random() - 0.5) * 1.6;
          p.vz = (Math.random() - 0.5) * 1.2;
          p.maxLife = 0.18 + Math.random() * 0.16;
          p.life = p.maxLife;
          p.size = 0.65 + Math.random() * 0.8;
          p.r = Math.min(2.0, (col.r + 0.16) * 1.45);
          p.g = Math.min(2.0, (col.g + 0.16) * 1.45);
          p.b = Math.min(2.0, (col.b + 0.16) * 1.45);
          p.gravity = 0;
          p.stretch = 3.2;
          break;
        }
      }
    }
  }

  private spawnShockwave(x: number, y: number, z: number, hex: string, maxScale: number, maxLife: number): void {
    let slot = this.shockwavePool.find((s) => !s.active);
    if (!slot) {
      slot = this.shockwavePool.reduce((a, b) => (a.life < b.life ? a : b));
    }
    slot.active = true;
    slot.life = maxLife;
    slot.maxLife = maxLife;
    slot.maxScale = maxScale;
    slot.mat.color.set(hex).multiplyScalar(1.65);
    slot.mat.opacity = 0.95;
    slot.mesh.position.set(x, y, z + 0.15);
    slot.mesh.scale.setScalar(0.5);
    slot.mesh.visible = true;
  }

  private animateCrawlerLegs(vis: CarVisual, phase: number, airborne: boolean): void {
    if (!vis.legsA || !vis.legsB) return;
    if (airborne) {
      vis.legsA.rotation.z = -0.32;
      vis.legsB.rotation.z = -0.32;
      vis.legsA.position.y = 0.58;
      vis.legsB.position.y = 0.58;
    } else {
      const s = Math.sin(phase * 2.4);
      vis.legsA.rotation.z = s * 0.24;
      vis.legsB.rotation.z = -s * 0.24;
      vis.legsA.position.y = 0.56 + Math.max(0, s) * 0.12;
      vis.legsB.position.y = 0.56 + Math.max(0, -s) * 0.12;
    }
  }

  private updateCarBoostRibbon(vis: CarVisual, car: CarState, boosting: boolean, dt: number): void {
    const arr = vis.boostRibbonXY;
    const tailX = car.x - Math.cos(car.angle) * 1.42;
    const tailY = car.y - Math.sin(car.angle) * 1.42;

    if (boosting) {
      if (vis.boostRibbonActive <= 0.01) {
        for (let i = 0; i < CAR_TRAIL_SEGMENTS; i++) {
          arr[i * 2] = tailX;
          arr[i * 2 + 1] = tailY;
        }
      }
      vis.boostRibbonActive = Math.min(1.0, vis.boostRibbonActive + dt * 9.0);
    } else {
      vis.boostRibbonActive = Math.max(0.0, vis.boostRibbonActive - dt * 5.5);
    }

    if (vis.boostRibbonActive <= 0.01) {
      vis.boostRibbonMesh.visible = false;
      return;
    }

    for (let i = CAR_TRAIL_SEGMENTS - 1; i > 0; i--) {
      arr[i * 2] = arr[(i - 1) * 2];
      arr[i * 2 + 1] = arr[(i - 1) * 2 + 1];
    }
    arr[0] = tailX;
    arr[1] = tailY;

    const posAttr = vis.boostRibbonGeo.getAttribute('position') as THREE.BufferAttribute;
    const maxW = 0.42 * vis.boostRibbonActive;
    for (let i = 0; i < CAR_TRAIL_SEGMENTS; i++) {
      const px = arr[i * 2];
      const py = arr[i * 2 + 1];
      const nxIdx = Math.min(i + 1, CAR_TRAIL_SEGMENTS - 1);
      const dx = px - arr[nxIdx * 2];
      const dy = py - arr[nxIdx * 2 + 1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const taper = (1 - i / (CAR_TRAIL_SEGMENTS - 1)) * maxW;
      posAttr.setXYZ(i * 2, px + nx * taper, py + ny * taper, -0.06);
      posAttr.setXYZ(i * 2 + 1, px - nx * taper, py - ny * taper, -0.06);
    }
    posAttr.needsUpdate = true;
    vis.boostRibbonMat.opacity = 0.56 * vis.boostRibbonActive;
    vis.boostRibbonMesh.visible = true;
  }

  private renderFrame(): void {
    if (this.quality === 'ultra') {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  render(dt: number, state: MatchState | null, localPlayerId: string | null, held = false): void {
    // Self-heal any iOS Safari / PWA rotation or address-bar aspect mismatch immediately
    const canvas = this.renderer.domElement;
    const cw = Math.round(canvas.clientWidth);
    const ch = Math.round(canvas.clientHeight);
    if (cw > 0 && ch > 0 && (cw !== this.viewportW || ch !== this.viewportH)) {
      this.handleResize();
    }

    this.clockSec += dt;
    this.sharedTime.value = this.clockSec;
    this.updateDynamicResolution(dt);
    this.updateStadiumAmbient(dt);
    this.updateParticles(dt);
    this.updateShockwaves(dt);

    if (this.mode === 'showcase') {
      this.showcaseAngle += dt * 0.48;
      if (this.showcaseCarVisual) {
        this.showcaseCarVisual.root.rotation.y = this.showcaseAngle;
        if (this.showcaseCarVisual.wheelFront) this.showcaseCarVisual.wheelFront.rotation.z -= dt * 3.2;
        if (this.showcaseCarVisual.wheelBack) this.showcaseCarVisual.wheelBack.rotation.z -= dt * 3.2;
        this.animateCrawlerLegs(this.showcaseCarVisual, this.clockSec * 2.8, false);
      }
      if (this.showcaseKeyLight) {
        const ka = this.clockSec * 0.65;
        this.showcaseKeyLight.position.set(Math.cos(ka) * 5.2, 4.2 + Math.sin(ka * 1.4) * 0.6, Math.sin(ka) * 5.2 + 2.2);
      }
      const driftX = Math.sin(this.clockSec * 0.35) * 0.35;
      const driftY = Math.cos(this.clockSec * 0.28) * 0.08;
      this.tmpVecA.set(this.showcaseCamGoal.x + driftX, this.showcaseCamGoal.y + driftY, this.showcaseCamGoal.z);
      this.camera.position.lerp(this.tmpVecA, Math.min(1, dt * 5));
      this.camera.lookAt(0, 0.72, 0);
      this.updateJumbotron(0, 0, '67LORD ARENA');
      this.renderFrame();
      return;
    }

    if (!state) {
      this.renderFrame();
      return;
    }

    const mins = Math.floor(Math.max(0, state.timeRemaining) / 60);
    const secs = Math.floor(Math.max(0, state.timeRemaining) % 60);
    const sub =
      state.mode === 'freeplay'
        ? 'FREEPLAY TRAINING'
        : state.isOvertime
        ? `OVERTIME +${mins}:${secs.toString().padStart(2, '0')}`
        : `67LORD ARENA • ${mins}:${secs.toString().padStart(2, '0')}`;
    this.updateJumbotron(state.scoreBlue, state.scoreOrange, sub);

    // Instant Goal Replay: record ~60Hz snapshots during live play, then play back in 0.55x slow-mo during goal celebration!
    // A held match stands still, which would show up as a freeze in the replay.
    if (state.phase === 'playing' && state.mode !== 'freeplay' && !held) {
      this.replayActive = false;
      this.replaySampleAccum += dt;
      if (this.replaySampleAccum >= 1 / 60) {
        this.replaySampleAccum = 0;
        this.replayFrames.push({
          ballX: state.ball.x,
          ballY: state.ball.y,
          ballRotX: state.ball.rotX,
          ballRotZ: state.ball.rotZ,
          cars: state.cars.map((c) => ({
            id: c.id,
            x: c.x,
            y: c.y,
            angle: c.angle,
            facing: c.facing,
            airRollAngle: c.airRollAngle,
            isBoosting: c.isBoosting,
            wheelSpin: c.wheelSpin,
            hidden: (c.respawnTimer ?? 0) > 0,
          })),
        });
        if (this.replayFrames.length > REPLAY_MAX_FRAMES) this.replayFrames.shift();
      }
    } else if (
      state.phase === 'goal' &&
      state.mode !== 'freeplay' &&
      state.phaseTimer < PHYSICS.GOAL_CELEBRATION_TIME - 0.95 &&
      this.replayFrames.length > 24
    ) {
      if (!this.replayActive) {
        this.replayActive = true;
        // Start replay ~1.9 seconds before the goal went in!
        this.replayPlayhead = Math.max(0, this.replayFrames.length - 115);
      }
      this.replayPlayhead = Math.min(this.replayFrames.length - 1, this.replayPlayhead + dt * 36);
      const rf = this.replayFrames[Math.floor(this.replayPlayhead)];
      if (rf) {
        for (const rc of rf.cars) {
          const vis = this.carVisuals.get(rc.id);
          if (!vis) continue;
          vis.root.visible = !rc.hidden;
          vis.shadowBlob.visible = !rc.hidden;
          vis.nameSprite.visible = !rc.hidden;
          if (!rc.hidden) {
            vis.root.position.set(rc.x, rc.y, 0);
            vis.root.rotation.set(0, 0, rc.angle);
            vis.bodyPivot.rotation.set((rc.facing < 0 ? Math.PI : 0) + rc.airRollAngle, 0, 0);
            vis.nameSprite.position.set(rc.x, rc.y + 1.95, 0);
            vis.flameOuterL.visible = rc.isBoosting;
            vis.flameOuterR.visible = rc.isBoosting;
            vis.boostGlowFloor.visible = rc.isBoosting;
            if (vis.wheelFront) vis.wheelFront.rotation.z = -rc.wheelSpin;
            if (vis.wheelBack) vis.wheelBack.rotation.z = -rc.wheelSpin;
          }
        }
        this.ballRoot.position.set(rf.ballX, rf.ballY, 0);
        this.ballMeshGroup.rotation.set(rf.ballRotX, 0, rf.ballRotZ);
        this.hexSharedUniforms.uBallPos.value.set(rf.ballX, rf.ballY, 0);
        // Dramatic diagonal slow-mo replay zoom angled into the goal!
        const rSmooth = Math.min(1, dt * 6.5);
        const goalAngleX = -Math.sign(rf.ballX || 1) * 5.5;
        this.camTarget.x += (rf.ballX * 0.82 - this.camTarget.x) * rSmooth;
        this.camTarget.y += (Math.max(5.0, rf.ballY * 0.78 + 1.2) - this.camTarget.y) * rSmooth;
        this.camPos.x += (this.camTarget.x * 0.75 + goalAngleX - this.camPos.x) * rSmooth;
        this.camPos.y += (this.camTarget.y + 2.4 - this.camPos.y) * rSmooth;
        this.camPos.z += (19.5 - this.camPos.z) * rSmooth;
        this.camera.position.set(this.camPos.x, this.camPos.y, this.camPos.z);
        this.camera.lookAt(this.camTarget.x, this.camTarget.y - 0.3, 0);
        this.renderFrame();
        return;
      }
    } else if (state.phase !== 'goal') {
      if (this.replayActive) {
        this.replayActive = false;
        this.replayFrames.length = 0;
      }
    }

    const activeIds = new Set<string>();
    let focusCar: CarState | null = null;

    for (const car of state.cars) {
      activeIds.add(car.id);
      if (car.id === localPlayerId) focusCar = car;

      const wrapId = car.cosmetics.wrapId ?? '67lord';
      let vis = this.carVisuals.get(car.id);
      if (!vis) {
        vis = this.createCarVisual(car.name, car.team, car.cosmetics, true, car.id === localPlayerId);
        this.carVisuals.set(car.id, vis);
        this.scene.add(vis.root);
      } else {
        if (vis.modelId !== car.cosmetics.modelId || vis.paintHex !== car.cosmetics.paintHex || vis.wrapId !== wrapId) {
          this.mountCarModel(vis, car.cosmetics.modelId, car.cosmetics.paintHex, car.cosmetics.boostColor, wrapId);
        }
        if (vis.cachedName !== car.name) {
          const oldMat = vis.nameSprite.material as THREE.SpriteMaterial;
          oldMat.map?.dispose();
          oldMat.dispose();
          this.scene.remove(vis.nameSprite);
          vis.nameSprite = this.createNameplate(car.name, car.team, !!vis.noseArrow);
          this.scene.add(vis.nameSprite);
          vis.cachedName = car.name;
        }
      }

      const isDemolished = (car.respawnTimer ?? 0) > 0;
      vis.root.visible = !isDemolished;
      vis.shadowBlob.visible = !isDemolished;
      vis.nameSprite.visible = !isDemolished;
      if (isDemolished) {
        vis.boostRibbonMesh.visible = false;
        continue;
      }

      vis.root.position.set(car.x, car.y, 0);
      vis.root.rotation.set(0, 0, car.angle);
      const upsideFlip = car.facing < 0 ? Math.PI : 0;
      vis.bodyPivot.rotation.set(upsideFlip + car.airRollAngle, 0, 0);
      vis.nameSprite.position.set(car.x, car.y + 1.95, 0);

      if (vis.wheelFront) vis.wheelFront.rotation.z = -car.wheelSpin;
      if (vis.wheelBack) vis.wheelBack.rotation.z = -car.wheelSpin;
      this.animateCrawlerLegs(vis, car.wheelSpin, !car.grounded);

      const boosting = car.isBoosting && state.phase !== 'countdown';
      vis.flameOuterL.visible = boosting;
      vis.flameOuterR.visible = boosting;
      vis.boostGlowFloor.visible = boosting;
      if (boosting) {
        const flicker = 0.85 + Math.random() * 0.55;
        vis.flameOuterL.scale.set(flicker, 1.0, 1.0);
        vis.flameOuterR.scale.set(flicker, 1.0, 1.0);
        vis.flameMat.uniforms.uIntensity.value = 1.05 + Math.random() * 0.25;
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 6.8;
        this.spawnBoostParticle(car);
      } else {
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 2.4;
      }

      this.updateCarBoostRibbon(vis, car, boosting, dt);

      vis.flipRing.visible = !car.grounded && car.hasFlip;
      vis.sonicCone.visible = car.supersonic && state.phase === 'playing';
      if (vis.sonicCone.visible) vis.sonicCone.rotation.x += dt * 16;

      const altScale = Math.max(0.32, 1.0 - Math.max(0, car.y - PHYSICS.CAR_GROUND_R) / 20.0);
      vis.shadowBlob.position.set(car.x, 0.035, 0);
      vis.shadowBlob.scale.setScalar(altScale);
      (vis.shadowBlob.material as THREE.MeshBasicMaterial).opacity = altScale * 0.68;
    }

    for (const [id, vis] of this.carVisuals.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(vis.root);
        this.scene.remove(vis.shadowBlob);
        this.scene.remove(vis.nameSprite);
        this.scene.remove(vis.boostRibbonMesh);
        this.disposeCarVisual(vis);
        this.carVisuals.delete(id);
      }
    }

    this.syncBall(state.ball, dt);

    if (!focusCar && state.cars.length > 0) focusCar = state.cars[0];
    this.updateMatchCamera(dt, state.ball, focusCar);

    this.renderFrame();
  }

  private updateStadiumAmbient(dt: number): void {
    this.blueGoalFieldMat.uniforms.uTime.value = this.clockSec;
    this.orangeGoalFieldMat.uniforms.uTime.value = this.clockSec;
    this.blueGoalFieldMat.uniforms.uImpactAge.value = Math.min(20, this.blueGoalFieldMat.uniforms.uImpactAge.value + dt);
    this.orangeGoalFieldMat.uniforms.uImpactAge.value = Math.min(20, this.orangeGoalFieldMat.uniforms.uImpactAge.value + dt);

    const hype = this.crowdExcitement;
    if (this.lavatriceDrum) {
      this.lavatriceDrum.rotation.z -= dt * (3.2 + hype * 14.0);
    }
    this.lavatriceGroup.position.y = 4.6 + Math.abs(Math.sin(this.clockSec * (2.6 + hype * 8.0))) * (0.32 + hype * 1.1);
    this.lavatriceGroup.rotation.z = Math.sin(this.clockSec * (2.2 + hype * 5.0)) * (0.04 + hype * 0.09);

    this.fridgeGroup.position.y = 5.2 + Math.abs(Math.sin(this.clockSec * (1.8 + hype * 6.0) + 1.1)) * (0.18 + hype * 0.7);
    this.broccoliGroup.position.y = 2.6 + Math.abs(Math.sin(this.clockSec * (4.5 + hype * 10.0))) * (0.45 + hype * 1.2);
    this.broccoliGroup.rotation.y = this.clockSec * (1.5 + hype * 6.0);

    if (this.replacementMoon) {
      this.replacementMoon.position.y = 34 + Math.sin(this.clockSec * 0.5) * 0.7;
    }

    for (let i = 0; i < this.spotlights.length; i++) {
      const b = this.spotlights[i];
      const base = i < 2 ? -0.22 : 0.22;
      b.rotation.z = base + Math.sin(this.clockSec * (0.45 + i * 0.12) + i) * 0.14;
    }

    for (let i = 0; i < this.boostPadRings.length; i++) {
      const s = 0.94 + Math.sin(this.clockSec * 4.0 + i) * 0.08;
      this.boostPadRings[i].scale.setScalar(s);
    }

    this.crowdExcitement = Math.max(0, this.crowdExcitement - dt * 0.35);

    this.crowdAccum += dt;
    if (this.crowdAccum >= 0.033) {
      this.crowdAccum = 0;
      const bounceAmp = 0.15 + this.crowdExcitement * 0.7;
      const bounceFreq = 2.8 + this.crowdExcitement * 9.0;
      this.dummy.rotation.set(0, 0, 0);
      for (let i = 0; i < this.crowdBasePos.length; i++) {
        const c = this.crowdBasePos[i];
        const dy = Math.abs(Math.sin(this.clockSec * bounceFreq + c.phase)) * bounceAmp;
        this.dummy.position.set(c.x, c.y + dy, c.z);
        const sc = 0.85 + Math.sin(this.clockSec * 3.5 + c.phase) * 0.2 + this.crowdExcitement * 0.35;
        this.dummy.scale.setScalar(sc);
        this.dummy.updateMatrix();
        this.crowdMesh.setMatrixAt(i, this.dummy.matrix);
      }
      this.crowdMesh.instanceMatrix.needsUpdate = true;
    }
  }

  private syncBall(ball: BallState, dt: number): void {
    this.ballRoot.position.set(ball.x, ball.y, 0);
    this.ballMeshGroup.rotation.set(ball.rotX, 0, ball.rotZ);

    if (this.ballRing) {
      this.ballRing.rotation.x += dt * 2.2;
      this.ballRing.rotation.y += dt * 3.1;
    }

    const accentHex =
      ball.lastShotType === 'gold' && ball.hitFlash > 0.08
        ? '#ffd000'
        : ball.lastShotType === 'purple' && ball.hitFlash > 0.08
        ? '#c084fc'
        : ball.lastShotType === 'red' && ball.hitFlash > 0.08
        ? '#ff2a9d'
        : ball.lastTouchTeam === 'blue'
        ? '#00f0ff'
        : ball.lastTouchTeam === 'orange'
        ? '#ff6a00'
        : '#7dd3fc';

    this.hexSharedUniforms.uBallPos.value.set(ball.x, ball.y, 0);
    this.hexSharedUniforms.uBallColor.value.set(accentHex);

    if (this.ballCoreMat) {
      this.ballCoreMat.emissive.set(accentHex);
      this.ballCoreMat.emissiveIntensity = 2.3 + ball.hitFlash * 4.0;
    }
    this.ballLight.color.set(accentHex);
    this.ballLight.intensity = 5.2 + ball.hitFlash * 6.0;
    (this.ballHalo.material as THREE.SpriteMaterial).color.set(accentHex);
    (this.ballHalo.material as THREE.SpriteMaterial).opacity = 0.36 + ball.hitFlash * 0.34;

    const bAlt = Math.max(0.28, 1.0 - ball.y / 21.0);
    this.ballShadow.position.set(ball.x, 0.035, 0);
    this.ballShadow.scale.setScalar(bAlt);
    (this.ballShadow.material as THREE.MeshBasicMaterial).opacity = bAlt * 0.72;

    const arr = this.ballTrailXY;
    if (!this.ballTrailInit) {
      for (let i = 0; i < TRAIL_SEGMENTS; i++) {
        arr[i * 2] = ball.x;
        arr[i * 2 + 1] = ball.y;
      }
      this.ballTrailInit = true;
    } else {
      for (let i = TRAIL_SEGMENTS - 1; i > 0; i--) {
        arr[i * 2] = arr[(i - 1) * 2];
        arr[i * 2 + 1] = arr[(i - 1) * 2 + 1];
      }
      arr[0] = ball.x;
      arr[1] = ball.y;
    }

    const posAttr = this.ballTrailGeo.getAttribute('position') as THREE.BufferAttribute;
    const speedNorm = Math.min(1, Math.hypot(ball.vx, ball.vy) / 25.0);
    const maxWidth = 0.48 + speedNorm * 0.8;

    for (let i = 0; i < TRAIL_SEGMENTS; i++) {
      const px = arr[i * 2];
      const py = arr[i * 2 + 1];
      const nIdx = Math.min(i + 1, TRAIL_SEGMENTS - 1);
      const dx = px - arr[nIdx * 2];
      const dy = py - arr[nIdx * 2 + 1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const taper = (1 - i / (TRAIL_SEGMENTS - 1)) * maxWidth;

      posAttr.setXYZ(i * 2, px + nx * taper, py + ny * taper, -0.05);
      posAttr.setXYZ(i * 2 + 1, px - nx * taper, py - ny * taper, -0.05);
    }
    posAttr.needsUpdate = true;
    this.ballTrailMat.color.set(accentHex).multiplyScalar(1.35);
    this.ballTrailMat.opacity = 0.28 + speedNorm * 0.52;
  }

  /** Where a spot in the arena appears on the screen, in CSS pixels. */
  toScreen(x: number, y: number): { x: number; y: number } {
    this.screenPoint.set(x, y, 0).project(this.camera);
    return { x: ((this.screenPoint.x + 1) / 2) * window.innerWidth, y: ((1 - this.screenPoint.y) / 2) * window.innerHeight };
  }

  private updateMatchCamera(dt: number, ball: BallState, car: CarState | null): void {
    // Lead slightly ahead of ball momentum for dynamic action framing
    const leadX = Math.max(-4.5, Math.min(4.5, ball.vx * 0.16));
    const leadY = Math.max(-2.2, Math.min(2.6, ball.vy * 0.10));

    const fx = car ? (ball.x + leadX) * 0.62 + car.x * 0.38 : ball.x + leadX;
    const fy = car ? (ball.y + leadY) * 0.60 + car.y * 0.40 : ball.y + leadY;
    const spanX = car ? Math.abs(ball.x - car.x) : 10;
    const spanY = car ? Math.abs(ball.y - car.y) : 8;

    const aspectBoost = this.camera.aspect < 1.3 ? 11.5 : this.camera.aspect < 1.85 ? 3.5 : 0.0;
    const targetZ = Math.min(44, Math.max(24.5, 25.0 + spanX * 0.46 + spanY * 0.36 + aspectBoost));

    // Wider active tracking across the full pitch & sky
    const clampedX = Math.max(-15.5, Math.min(15.5, fx * 0.72));
    const clampedY = Math.max(5.6, Math.min(14.2, fy * 0.66 + 2.8));

    const smooth = Math.min(1, dt * 6.8);
    this.camTarget.x += (clampedX - this.camTarget.x) * smooth;
    this.camTarget.y += (clampedY - this.camTarget.y) * smooth;

    // Dynamic 3D oblique yaw angle (non-parallel to the track!):
    // Swings behind the attacking play & slightly toward the player's side so you see 3D depth into the goals.
    const arenaYaw = -this.camTarget.x * 0.34;
    const playerSideBias = car ? Math.max(-3.6, Math.min(3.6, (car.x - ball.x) * 0.22)) : 0;
    const desiredPosX = Math.max(-16.5, Math.min(16.5, this.camTarget.x + arenaYaw + playerSideBias));

    // Dynamic stadium elevation: higher broadcast vantage on ground plays, tilting up smoothly on high aerials
    const aerialRatio = Math.max(0, Math.min(1, (fy - 5.0) / 11.0));
    const elevationOffset = 4.2 - aerialRatio * 3.0;
    const desiredPosY = Math.max(6.8, Math.min(15.2, this.camTarget.y + elevationOffset));

    this.camPos.x += (desiredPosX - this.camPos.x) * Math.min(1, dt * 5.2);
    this.camPos.y += (desiredPosY - this.camPos.y) * Math.min(1, dt * 5.5);
    this.camPos.z += (targetZ - this.camPos.z) * Math.min(1, dt * 4.8);

    const carSpeed = car ? Math.hypot(car.vx, car.vy) : 0;
    const boostFactor = car && car.supersonic ? 1.0 : car && car.isBoosting ? 0.58 : Math.max(0, (carSpeed - 14) / 14);
    const targetFov = 42 + boostFactor * 7.0;
    if (Math.abs(targetFov - this.currentFov) > 0.02) {
      this.currentFov += (targetFov - this.currentFov) * Math.min(1, dt * 6.5);
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    const targetLines = car && car.supersonic ? 1.0 : car && car.isBoosting && carSpeed > 14 ? 0.45 : 0.0;
    this.speedLineIntensity += (targetLines - this.speedLineIntensity) * Math.min(1, dt * 8.0);
    this.speedLinesMat.uniforms.uIntensity.value = this.speedLineIntensity;
    if (car && this.speedLineIntensity > 0.02) {
      this.speedLinesMat.uniforms.uColor.value.set(car.cosmetics.boostColor);
    }
    this.speedLinesMesh.visible = this.speedLineIntensity > 0.015;

    const targetRoll = car ? Math.max(-0.055, Math.min(0.055, -car.vx * 0.0018)) : 0;
    this.currentRoll += (targetRoll - this.currentRoll) * Math.min(1, dt * 5.0);

    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.01) {
      sx = (Math.random() - 0.5) * this.shakeIntensity;
      sy = (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 3.4);
    }

    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.lookAt(this.camTarget.x, this.camTarget.y - 0.65, 0);
    this.camera.rotation.z += this.currentRoll;
  }

  private updateParticles(dt: number): void {
    let dirty = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      dirty = true;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.dummy.position.set(0, -100, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.particleMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const t = p.life / p.maxLife;
      const baseSc = p.size * t;

      this.tmpVecA.set(p.vx, p.vy, p.vz);
      const speed = this.tmpVecA.length();
      if (speed > 0.5) {
        this.tmpVecB.copy(this.tmpVecA).multiplyScalar(1 / speed);
        this.tmpQuat.setFromUnitVectors(this.unitZ, this.tmpVecB);
        this.dummy.quaternion.copy(this.tmpQuat);
        const streakLen = Math.min(4.8, 1.0 + (speed / 12.0) * p.stretch);
        this.dummy.scale.set(baseSc * 0.55, baseSc * 0.55, baseSc * streakLen);
      } else {
        this.dummy.quaternion.identity();
        this.dummy.scale.setScalar(baseSc);
      }

      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.updateMatrix();
      this.particleMesh.setMatrixAt(i, this.dummy.matrix);
      this.particleMesh.setColorAt(i, this.tmpColor.setRGB(p.r, p.g, p.b));
    }
    if (dirty) {
      this.particleMesh.instanceMatrix.needsUpdate = true;
      if (this.particleMesh.instanceColor) this.particleMesh.instanceColor.needsUpdate = true;
    }
  }

  private updateShockwaves(dt: number): void {
    for (let i = 0; i < this.shockwavePool.length; i++) {
      const sw = this.shockwavePool[i];
      if (!sw.active) continue;
      sw.life -= dt;
      if (sw.life <= 0) {
        sw.active = false;
        sw.mesh.visible = false;
        continue;
      }
      const progress = 1.0 - sw.life / sw.maxLife;
      const scale = 0.5 + progress * sw.maxScale;
      sw.mesh.scale.setScalar(scale);
      sw.mat.opacity = (1.0 - progress) * 0.9;
    }
  }
}
