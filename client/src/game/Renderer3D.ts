import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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
import { getCarWrapTexture } from './WrapTextures';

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
}

interface Shockwave {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface CarVisual {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  modelOffset: THREE.Group;
  modelRoot: THREE.Object3D | null;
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
  flameCoreL: THREE.Mesh;
  flameCoreR: THREE.Mesh;
  underglow: THREE.Mesh;
  flipRing: THREE.Mesh;
  sonicCone: THREE.Mesh;
  shadowBlob: THREE.Mesh;
  nameSprite: THREE.Sprite;
  boostLight: THREE.PointLight;
  cachedName: string;
}

const MAX_PARTICLES = 500;
const TRAIL_SEGMENTS = 24;
const CROWD_COUNT = 300;

export class Renderer3D {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private loader = new GLTFLoader();

  private carTemplates = new Map<string, { scene: THREE.Group; minY: number }>();
  private loadingModels = new Set<string>();
  private ballTemplate: THREE.Group | null = null;

  private carVisuals = new Map<string, CarVisual>();
  private ballRoot = new THREE.Group();
  private ballMeshGroup = new THREE.Group();
  private ballCoreMat: THREE.MeshStandardMaterial | null = null;
  private ballShadow: THREE.Mesh;
  private ballLight: THREE.PointLight;
  private ballHalo: THREE.Sprite;

  private ballTrailPts: THREE.Vector3[] = [];
  private ballTrailGeo: THREE.BufferGeometry;
  private ballTrailMesh: THREE.Mesh;
  private ballTrailMat: THREE.MeshBasicMaterial;

  // Showcase turntable
  private showcaseGroup = new THREE.Group();
  private showcaseRingMat!: THREE.MeshBasicMaterial;
  private showcaseCarVisual: CarVisual | null = null;
  private showcaseAngle = 0.62;
  private mode: 'showcase' | 'match' = 'showcase';

  // Arena dynamic visuals + 67LORD animated background mascots!
  private blueGoalBarrierMat!: THREE.MeshBasicMaterial;
  private orangeGoalBarrierMat!: THREE.MeshBasicMaterial;
  private spotlights: THREE.Mesh[] = [];
  private crowdMesh!: THREE.InstancedMesh;
  private crowdBasePos: { x: number; y: number; z: number; phase: number }[] = [];
  private crowdExcitement = 0;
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

  private particles: Particle[] = [];
  private particleMesh: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private shockwaves: Shockwave[] = [];
  private glowTex: THREE.CanvasTexture;

  private camPos = new THREE.Vector3(0, 10, 36);
  private camTarget = new THREE.Vector3(0, 7.5, 0);
  private shakeIntensity = 0;
  private clockSec = 0;

  private quality: 'ultra' | 'balanced' = 'ultra';
  private sunLight!: THREE.DirectionalLight;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.applyPixelRatio();

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#130b2e', 0.0046);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.25, 300);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.032).texture;
    this.scene.environment = envTex;
    this.scene.environmentIntensity = 1.15;
    pmrem.dispose();

    this.glowTex = this.createRadialGlowTexture();

    this.buildSkyDome();
    this.setupLighting();
    this.buildArena();

    // Ball setup
    this.ballShadow = this.createShadowBlob(1.75);
    this.scene.add(this.ballShadow);
    this.ballLight = new THREE.PointLight('#00f0ff', 5.5, 15);
    this.ballRoot.add(this.ballLight);

    this.ballHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: '#00f0ff',
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.ballHalo.scale.set(4.8, 4.8, 1);
    this.ballRoot.add(this.ballHalo);
    this.ballRoot.add(this.ballMeshGroup);
    this.scene.add(this.ballRoot);

    // Tapered 3D plasma ribbon trail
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
      opacity: 0.65,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ballTrailMesh = new THREE.Mesh(this.ballTrailGeo, this.ballTrailMat);
    this.ballTrailMesh.frustumCulled = false;
    this.scene.add(this.ballTrailMesh);

    this.buildShowcaseTurntable();
    this.scene.add(this.showcaseGroup);

    // Single-draw-call Instanced Particle Pool
    const pGeo = new THREE.OctahedronGeometry(0.19, 0);
    const pMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, MAX_PARTICLES);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.frustumCulled = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false, x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1, size: 0.1, r: 1, g: 1, b: 1, gravity: 0,
      });
      this.dummy.position.set(0, -100, 0);
      this.dummy.scale.set(0.001, 0.001, 0.001);
      this.dummy.updateMatrix();
      this.particleMesh.setMatrixAt(i, this.dummy.matrix);
      this.particleMesh.setColorAt(i, this.tmpColor.setRGB(1, 1, 1));
    }
    this.scene.add(this.particleMesh);

    this.preloadAssets();

    window.addEventListener('resize', this.handleResize);
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.handleResize();
  }

  setQuality(q: 'ultra' | 'balanced'): void {
    this.quality = q;
    this.renderer.shadowMap.enabled = q === 'ultra';
    this.applyPixelRatio();
  }

  private applyPixelRatio(): void {
    const maxDpr = this.quality === 'ultra' ? 3.0 : 1.5;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  }

  private handleResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.applyPixelRatio();
  };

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

  private buildSkyDome(): void {
    // Rich Outrun / Synthwave Sunset-Violet-Cyan sky!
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

    // Electric Cyan & Molten Coral horizon washes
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
        new THREE.SphereGeometry(195, 24, 16),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
      )
    );

    // 67LORD Easter Egg: "The Moon Quit" -> Giant goofy glowing Replacement Moon high in the sky!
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
    // Subtle craters & hilarious unbothered face ("The Moon Quit" replacement!)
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
    const hemi = new THREE.HemisphereLight('#d8eaff', '#2c174d', 1.45);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight('#fff6e8', 2.4);
    this.sunLight.position.set(10, 32, 24);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.bias = -0.0012;
    this.sunLight.shadow.normalBias = 0.025;
    this.sunLight.shadow.camera.left = -28;
    this.sunLight.shadow.camera.right = 28;
    this.sunLight.shadow.camera.top = 24;
    this.sunLight.shadow.camera.bottom = -6;
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 75;
    this.scene.add(this.sunLight);

    const magentaRim = new THREE.DirectionalLight('#ff4fd8', 1.0);
    magentaRim.position.set(-16, 16, -20);
    this.scene.add(magentaRim);

    const blueGoalLight = new THREE.PointLight('#00e5ff', 58, 48, 1.3);
    blueGoalLight.position.set(-ARENA.HALF_W + 3.5, 9.5, 6);
    this.scene.add(blueGoalLight);

    const orangeGoalLight = new THREE.PointLight('#ff6a00', 58, 48, 1.3);
    orangeGoalLight.position.set(ARENA.HALF_W - 3.5, 9.5, 6);
    this.scene.add(orangeGoalLight);
  }

  private createPitchTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d')!;

    // Rich electric cyber-turf (vivid aqua-indigo left -> royal violet midfield -> warm amber-crimson right!)
    const baseGrad = ctx.createLinearGradient(0, 0, 1024, 0);
    baseGrad.addColorStop(0.0, '#04395e');
    baseGrad.addColorStop(0.25, '#0b3b5b');
    baseGrad.addColorStop(0.5, '#19234f');
    baseGrad.addColorStop(0.75, '#471e38');
    baseGrad.addColorStop(1.0, '#632011');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Mowed cyber-turf stripes
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.055)' : 'rgba(0, 0, 0, 0.07)';
      ctx.fillRect(i * 64, 0, 64, 512);
    }

    // Crisp neon hex/grid lines
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.18)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
    }

    // Glowing sideline strips
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(0, 12, 512, 10);
    ctx.fillRect(0, 490, 512, 10);
    ctx.fillStyle = '#ff6a00';
    ctx.fillRect(512, 12, 512, 10);
    ctx.fillRect(512, 490, 512, 10);

    // Penalty boxes
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.68)';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 106, 150, 300);
    ctx.strokeStyle = 'rgba(255, 115, 0, 0.68)';
    ctx.strokeRect(864, 106, 150, 300);

    // Midfield #67 emblem watermark!
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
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
      roughness: 0.24,
      metalness: 0.36,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth + 1.5), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Holographic floor boost pads
    for (const px of [-15, -7, 7, 15]) {
      const col = px < 0 ? '#00f0ff' : '#ff7b00';
      const padBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.15, 0.08, 6),
        new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.85, roughness: 0.2 })
      );
      padBase.position.set(px, 0.02, 0);
      this.scene.add(padBase);

      const padRing = new THREE.Mesh(
        new THREE.RingGeometry(0.58, 0.86, 6),
        new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
      );
      padRing.rotation.x = -Math.PI / 2;
      padRing.position.set(px, 0.07, 0);
      this.scene.add(padRing);
      this.boostPadRings.push(padRing);
    }

    const ceilMat = new THREE.MeshStandardMaterial({
      color: '#1b1140',
      roughness: 0.25,
      metalness: 0.72,
      transparent: true,
      opacity: 0.45,
    });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, h, 0);
    this.scene.add(ceil);

    // Curved corner ramps
    const cornerSpecs: [number, number, number, string][] = [
      [-hw + cr, cr, Math.PI, '#0b3259'],
      [hw - cr, cr, Math.PI * 1.5, '#542116'],
      [hw - cr, h - cr, 0, '#44164a'],
      [-hw + cr, h - cr, Math.PI * 0.5, '#192a63'],
    ];
    for (const [cx, cy, startAng, tintHex] of cornerSpecs) {
      const segs = 14;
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
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ color: tintHex, roughness: 0.25, metalness: 0.65, side: THREE.DoubleSide })
      );
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }

    // Side walls
    const lowerWallH = ARENA.GOAL_BOTTOM - cr;
    const upperWallH = h - cr - ARENA.GOAL_TOP;
    for (const side of [-1, 1]) {
      const wx = side * hw;
      const wMat = new THREE.MeshStandardMaterial({
        color: side < 0 ? '#0d2b4e' : '#4a1e18',
        roughness: 0.28,
        metalness: 0.65,
      });
      if (lowerWallH > 0.05) {
        const low = new THREE.Mesh(new THREE.BoxGeometry(0.4, lowerWallH, depth), wMat);
        low.position.set(wx + side * 0.2, cr + lowerWallH * 0.5, 0);
        this.scene.add(low);
      }
      if (upperWallH > 0.05) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.4, upperWallH, depth), wMat);
        top.position.set(wx + side * 0.2, ARENA.GOAL_TOP + upperWallH * 0.5, 0);
        this.scene.add(top);
      }
    }

    // Steel structural ribs with neon magenta/cyan/orange strips
    const ribMat = new THREE.MeshStandardMaterial({ color: '#1f2347', metalness: 0.85, roughness: 0.22 });
    for (let rx = -16; rx <= 16; rx += 8) {
      const ledColor = rx < 0 ? '#00f0ff' : rx > 0 ? '#ff6a00' : '#ff2a9d';
      const ledMat = new THREE.MeshBasicMaterial({ color: ledColor });
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, depth + 0.6), ribMat);
      topBeam.position.set(rx, h + 0.18, 0);
      this.scene.add(topBeam);
      const topLed = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, depth), ledMat);
      topLed.position.set(rx, h - 0.02, 0);
      this.scene.add(topLed);
      const backPillar = new THREE.Mesh(new THREE.BoxGeometry(0.36, h, 0.36), ribMat);
      backPillar.position.set(rx, h * 0.5, -halfD - 0.25);
      this.scene.add(backPillar);
    }

    this.blueGoalBarrierMat = this.buildGoal(-1, '#00f0ff', depth * 0.82);
    this.orangeGoalBarrierMat = this.buildGoal(1, '#ff6a00', depth * 0.82);

    this.buildTubeNeonRim(hw, h, cr, halfD - 0.1);
    this.buildTubeNeonRim(hw, h, cr, -halfD + 0.1);

    this.buildStadiumBackdrop(hw, h, halfD);
    this.build67LordMascots(halfD);
  }

  /**
   * Builds Giant Animated 3D LAVATRICE (washing machine mascot!) on the left deck,
   * Giant Judgmental NEW FRIDGE + cheering REBEL BROCCOLI on the right deck,
   * and glowing 67LORD stadium sponsor billboards!
   */
  private build67LordMascots(halfD: number): void {
    // --- 1. GIANT LAVATRICE (Left Stadium Deck) ---
    const lav = this.lavatriceGroup;
    lav.position.set(-15.5, 4.6, -halfD - 6.0);
    lav.rotation.y = 0.26;

    const whiteGloss = new THREE.MeshPhysicalMaterial({ color: '#f1f5f9', metalness: 0.25, roughness: 0.15, clearcoat: 1.0 });
    const chrome = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.92, roughness: 0.14 });
    const darkPanel = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.6, roughness: 0.3 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const pinkGlow = new THREE.MeshBasicMaterial({ color: '#ff2a9d' });

    // Washing machine cabinet
    const body = new THREE.Mesh(new THREE.BoxGeometry(5.6, 7.2, 4.2), whiteGloss);
    lav.add(body);
    // Top control console strip
    const consoleStrip = new THREE.Mesh(new THREE.BoxGeometry(5.7, 1.3, 4.3), darkPanel);
    consoleStrip.position.set(0, 2.75, 0.05);
    lav.add(consoleStrip);
    // Dial & LED status dots
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14), chrome);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 2.75, 2.25);
    lav.add(dial);

    // Expressive cartoon glowing eyes on console!
    for (const ex of [-1.45, 1.45]) {
      const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      eyeWhite.position.set(ex, 2.85, 2.22);
      lav.add(eyeWhite);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: '#06b6d4' }));
      pupil.position.set(ex + 0.08, 2.82, 2.66);
      lav.add(pupil);
    }

    // Chrome porthole bezel + Spinning Neon Glass Drum!
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.32, 12, 28), chrome);
    bezel.position.set(0, -0.5, 2.15);
    lav.add(bezel);

    const drum = new THREE.Group();
    drum.position.set(0, -0.5, 2.08);
    // Swirl canvas texture inside glass drum!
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

    const drumDisk = new THREE.Mesh(
      new THREE.CircleGeometry(1.82, 24),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(dc) })
    );
    drum.add(drumDisk);
    this.lavatriceDrum = drum;
    lav.add(drum);

    // Floating Neon "LAVATRICE" crown sign above mascot
    lav.add(this.createSponsorBoard('LAVATRICE', '67LORD SPIN KING', '#00f0ff', '#071b33', 6.4, 1.75, 0, 4.9, 0.5));
    this.scene.add(lav);

    // --- 2. GIANT JUDGMENTAL NEW FRIDGE + REBEL BROCCOLI (Right Stadium Deck) ---
    const fridge = this.fridgeGroup;
    fridge.position.set(15.8, 5.2, -halfD - 6.0);
    fridge.rotation.y = -0.26;

    const steel = new THREE.MeshPhysicalMaterial({ color: '#94a3b8', metalness: 0.85, roughness: 0.2, clearcoat: 0.8 });
    const fBody = new THREE.Mesh(new THREE.BoxGeometry(4.8, 8.2, 3.6), steel);
    fridge.add(fBody);
    // Double-door split seam & metallic handles
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 8.0, 0.12), darkPanel);
    seam.position.set(0, 0, 1.82);
    fridge.add(seam);
    for (const hx of [-0.45, 0.45]) {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.4, 0.25), chrome);
      handle.position.set(hx, 0.4, 1.95);
      fridge.add(handle);
    }
    // Glowing Water/Ice Dispenser
    const disp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, 0.2), darkPanel);
    disp.position.set(-1.25, 0.2, 1.84);
    fridge.add(disp);
    const dispGlow = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.22), cyanGlow);
    dispGlow.position.set(-1.25, 0.8, 1.86);
    fridge.add(dispGlow);

    // Judgmental furrowed eyebrows + glowing eyes (Fridge Civil War!)
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.2), pinkGlow);
      eye.position.set(side * 1.15, 2.5, 1.86);
      fridge.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.24), darkPanel);
      brow.position.set(side * 1.12, 2.95, 1.9);
      brow.rotation.z = side * -0.22; // judgmental slant!
      fridge.add(brow);
    }
    fridge.add(this.createSponsorBoard('NEW FRIDGE', 'FRIDGE CIVIL WAR S2', '#ff6a00', '#2b1008', 6.4, 1.75, 0, 5.4, 0.4));
    this.scene.add(fridge);

    // Tiny cheering REBEL BROCCOLI beside the fridge!
    const broc = this.broccoliGroup;
    broc.position.set(11.6, 2.6, -halfD - 5.2);
    const stalk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.58, 1.8, 8),
      new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.6 })
    );
    broc.add(stalk);
    const crownMat = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.7, flatShading: true });
    for (const [bx, by, bz, br] of [[0, 1.25, 0, 1.15], [-0.75, 1.05, 0.2, 0.75], [0.75, 1.05, 0.2, 0.75], [0, 1.55, 0.3, 0.7]]) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(br, 1), crownMat);
      puff.position.set(bx, by, bz);
      broc.add(puff);
    }
    // Red rebel headband!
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
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    mesh.position.set(x, y, z);
    return mesh;
  }

  private buildGoal(side: -1 | 1, colorHex: string, goalZDepth: number): THREE.MeshBasicMaterial {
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

    const barGeo = new THREE.CylinderGeometry(0.26, 0.26, goalZDepth, 12);
    barGeo.rotateX(Math.PI / 2);

    const topBar = new THREE.Mesh(barGeo, neonMat);
    topBar.position.set(side * hw, gTop, 0);
    group.add(topBar);

    const botBar = new THREE.Mesh(barGeo, neonMat);
    botBar.position.set(side * hw, gBot, 0);
    group.add(botBar);

    const vPostGeo = new THREE.CylinderGeometry(0.2, 0.2, gH, 10);
    for (const pz of [-goalZDepth * 0.5, goalZDepth * 0.5]) {
      const post = new THREE.Mesh(vPostGeo, neonMat);
      post.position.set(side * hw, gBot + gH * 0.5, pz);
      group.add(post);
    }

    const plateGeo = new THREE.BoxGeometry(gD, 0.28, goalZDepth);
    const gFloor = new THREE.Mesh(plateGeo, darkFrame);
    gFloor.position.set(side * (hw + gD * 0.5), gBot - 0.14, 0);
    group.add(gFloor);

    const gCeil = new THREE.Mesh(plateGeo, darkFrame);
    gCeil.position.set(side * (hw + gD * 0.5), gTop + 0.14, 0);
    group.add(gCeil);

    const barrierMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const backNet = new THREE.Mesh(new THREE.PlaneGeometry(goalZDepth, gH), barrierMat);
    backNet.rotation.y = Math.PI / 2;
    backNet.position.set(side * (hw + gD), gBot + gH * 0.5, 0);
    group.add(backNet);

    const sideNet = new THREE.Mesh(new THREE.PlaneGeometry(gD, gH), barrierMat);
    sideNet.position.set(side * (hw + gD * 0.5), gBot + gH * 0.5, -goalZDepth * 0.5);
    group.add(sideNet);

    const gridPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 7; i++) {
      const y = gBot + (i / 7) * gH;
      gridPts.push(new THREE.Vector3(side * (hw + gD - 0.04), y, -goalZDepth * 0.5));
      gridPts.push(new THREE.Vector3(side * (hw + gD - 0.04), y, goalZDepth * 0.5));
    }
    for (let j = 0; j <= 6; j++) {
      const z = -goalZDepth * 0.5 + (j / 6) * goalZDepth;
      gridPts.push(new THREE.Vector3(side * (hw + gD - 0.04), gBot, z));
      gridPts.push(new THREE.Vector3(side * (hw + gD - 0.04), gTop, z));
    }
    group.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(gridPts),
        new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.78 })
      )
    );

    this.scene.add(group);
    return barrierMat;
  }

  private buildTubeNeonRim(hw: number, h: number, cr: number, z: number): void {
    const buildHalf = (side: -1 | 1, colorHex: string) => {
      const pts: THREE.Vector3[] = [];
      if (side < 0) {
        pts.push(new THREE.Vector3(0, 0, z));
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI * 1.5 - (i / 10) * (Math.PI * 0.5);
          pts.push(new THREE.Vector3(-hw + cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, z));
        }
        pts.push(new THREE.Vector3(-hw, ARENA.GOAL_BOTTOM, z));
        const upperPts: THREE.Vector3[] = [new THREE.Vector3(-hw, ARENA.GOAL_TOP, z)];
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI - (i / 10) * (Math.PI * 0.5);
          upperPts.push(new THREE.Vector3(-hw + cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, z));
        }
        upperPts.push(new THREE.Vector3(0, h, z));
        this.addNeonTube(pts, colorHex);
        this.addNeonTube(upperPts, colorHex);
      } else {
        pts.push(new THREE.Vector3(0, 0, z));
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI * 1.5 + (i / 10) * (Math.PI * 0.5);
          pts.push(new THREE.Vector3(hw - cr + Math.cos(a) * cr, cr + Math.sin(a) * cr, z));
        }
        pts.push(new THREE.Vector3(hw, ARENA.GOAL_BOTTOM, z));
        const upperPts: THREE.Vector3[] = [new THREE.Vector3(hw, ARENA.GOAL_TOP, z)];
        for (let i = 0; i <= 10; i++) {
          const a = (i / 10) * (Math.PI * 0.5);
          upperPts.push(new THREE.Vector3(hw - cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr, z));
        }
        upperPts.push(new THREE.Vector3(0, h, z));
        this.addNeonTube(pts, colorHex);
        this.addNeonTube(upperPts, colorHex);
      }
    };
    buildHalf(-1, '#00f0ff');
    buildHalf(1, '#ff6a00');
  }

  private addNeonTube(points: THREE.Vector3[], colorHex: string): void {
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, 24, 0.12, 6, false);
    this.scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colorHex })));
  }

  private buildStadiumBackdrop(hw: number, h: number, halfD: number): void {
    const stadium = new THREE.Group();

    const standMat = new THREE.MeshStandardMaterial({ color: '#131338', roughness: 0.5, metalness: 0.52 });
    const blueStripMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const orangeStripMat = new THREE.MeshBasicMaterial({ color: '#ff6a00' });
    const magentaStripMat = new THREE.MeshBasicMaterial({ color: '#ff2a9d' });

    for (let tier = 0; tier < 4; tier++) {
      const y = 2.2 + tier * 4.4;
      const z = -halfD - 9.5 - tier * 4.2;
      const bench = new THREE.Mesh(new THREE.BoxGeometry(hw * 2.9, 1.5, 2.8), standMat);
      bench.position.set(0, y, z);
      stadium.add(bench);

      const leftLed = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.42, 0.24, 0.24), tier % 2 === 0 ? blueStripMat : magentaStripMat);
      leftLed.position.set(-hw * 0.72, y + 0.76, z + 1.45);
      stadium.add(leftLed);

      const rightLed = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.42, 0.24, 0.24), orangeStripMat);
      rightLed.position.set(hw * 0.72, y + 0.76, z + 1.45);
      stadium.add(rightLed);
    }

    // Animated Instanced Stadium Crowd Light-Sticks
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

    // Floodlight Pylons + Volumetric Cones
    const pylonMat = new THREE.MeshStandardMaterial({ color: '#1e1b4b', metalness: 0.8, roughness: 0.25 });
    const lampMat = new THREE.MeshBasicMaterial({ color: '#f0f9ff' });
    const beamGeo = new THREE.ConeGeometry(8.8, 36, 16, 1, true);
    beamGeo.translate(0, -18, 0);

    for (const sx of [-26, -12, 12, 26]) {
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.95, 31, 0.95), pylonMat);
      pole.position.set(sx, 15.5, -halfD - 20);
      stadium.add(pole);

      const lamp = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.3, 0.7), lampMat);
      lamp.position.set(sx, 30.2, -halfD - 19.3);
      stadium.add(lamp);

      const flare = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: sx < 0 ? '#00f0ff' : '#ff8c42',
          transparent: true,
          opacity: 0.72,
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
          opacity: 0.068,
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

    // Cyberpunk Skyline Towers
    const towerMat = new THREE.MeshStandardMaterial({ color: '#120d36', roughness: 0.55, metalness: 0.5 });
    for (let i = -9; i <= 9; i++) {
      const th = 16 + ((Math.abs(i * 37) % 21) * 1.45);
      const tw = 3.2 + (Math.abs(i * 13) % 4);
      const tx = i * 6.8;
      const tz = -halfD - 40 - (Math.abs(i) % 3) * 7;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(tw, th, 4), towerMat);
      tower.position.set(tx, th * 0.5 - 4, tz);
      stadium.add(tower);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(tw * 0.85, 0.4, 0.4),
        i % 3 === 0 ? magentaStripMat : i < 0 ? blueStripMat : orangeStripMat
      );
      cap.position.set(tx, th - 4.2, tz + 2.1);
      stadium.add(cap);
    }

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
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.7, 0.28, 36),
      new THREE.MeshStandardMaterial({ color: '#141236', metalness: 0.88, roughness: 0.16 })
    );
    pad.position.set(0, 0.14, 0);
    pad.receiveShadow = true;
    this.showcaseGroup.add(pad);

    this.showcaseRingMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.32, 0.08, 12, 56), this.showcaseRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.29, 0);
    this.showcaseGroup.add(ring);

    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: '#ff2a9d',
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.03;
    this.showcaseGroup.add(halo);
  }

  private createShadowBlob(radius: number): THREE.Mesh {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.035;
    return mesh;
  }

  private preloadAssets(): void {
    this.loader.load(
      'models/ball.glb',
      (gltf) => {
        this.ballTemplate = gltf.scene;
        this.attachBallModel();
      },
      undefined,
      () => {
        const geo = new THREE.IcosahedronGeometry(PHYSICS.BALL_RADIUS, 1);
        const mat = new THREE.MeshPhysicalMaterial({ color: '#e2e8f0', metalness: 0.65, roughness: 0.2, clearcoat: 1.0, flatShading: true });
        this.ballMeshGroup.add(new THREE.Mesh(geo, mat));
      }
    );

    for (const car of CAR_CATALOG) {
      this.loadCarModel(car.id);
    }
  }

  private attachBallModel(): void {
    if (!this.ballTemplate) return;
    this.ballMeshGroup.clear();
    const clone = this.ballTemplate.clone(true);
    clone.scale.setScalar(PHYSICS.BALL_RADIUS);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        m.castShadow = true;
        const upgrade = (orig: THREE.Material): THREE.Material => {
          const mat = orig.clone() as THREE.MeshStandardMaterial;
          if (mat.name.includes('BallGlow')) {
            this.ballCoreMat = mat;
            return mat;
          }
          return new THREE.MeshPhysicalMaterial({
            color: mat.color,
            metalness: 0.68,
            roughness: 0.2,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            flatShading: true,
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

  private loadCarModel(modelId: string): void {
    if (this.carTemplates.has(modelId) || this.loadingModels.has(modelId)) return;
    this.loadingModels.add(modelId);
    this.loader.load(
      `models/${modelId}.glb?v=6`,
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const minY = Number.isFinite(box.min.y) ? box.min.y : 0;
        this.carTemplates.set(modelId, { scene: gltf.scene, minY });
        this.loadingModels.delete(modelId);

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
      },
      undefined,
      () => {
        this.loadingModels.delete(modelId);
      }
    );
  }

  private createCarVisual(name: string, team: Team, cosmetics: CarCosmetics, addShadow = true): CarVisual {
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    const modelOffset = new THREE.Group();
    modelOffset.position.y = -PHYSICS.CAR_GROUND_R;
    bodyPivot.add(modelOffset);
    root.add(bodyPivot);

    const outerGeo = new THREE.ConeGeometry(0.22, 1.65, 8);
    outerGeo.rotateZ(Math.PI / 2);
    outerGeo.translate(-0.82, 0, 0);
    const outerMat = new THREE.MeshBasicMaterial({
      color: cosmetics.boostColor,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const coreGeo = new THREE.ConeGeometry(0.12, 1.0, 8);
    coreGeo.rotateZ(Math.PI / 2);
    coreGeo.translate(-0.5, 0, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const flameOuterL = new THREE.Mesh(outerGeo, outerMat);
    flameOuterL.position.set(-1.26, 0.42, 0.24);
    flameOuterL.visible = false;
    modelOffset.add(flameOuterL);

    const flameOuterR = new THREE.Mesh(outerGeo, outerMat);
    flameOuterR.position.set(-1.26, 0.42, -0.24);
    flameOuterR.visible = false;
    modelOffset.add(flameOuterR);

    const flameCoreL = new THREE.Mesh(coreGeo, coreMat);
    flameCoreL.position.set(-1.26, 0.42, 0.24);
    flameCoreL.visible = false;
    modelOffset.add(flameCoreL);

    const flameCoreR = new THREE.Mesh(coreGeo, coreMat);
    flameCoreR.position.set(-1.26, 0.42, -0.24);
    flameCoreR.visible = false;
    modelOffset.add(flameCoreR);

    const underglow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 1.8),
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: cosmetics.paintHex,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.04;
    modelOffset.add(underglow);

    const flipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.86, 1.04, 24),
      new THREE.MeshBasicMaterial({
        color: team === 'blue' ? '#00f0ff' : '#ff8c00',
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

    const sonicGeo = new THREE.ConeGeometry(0.98, 1.85, 14, 1, true);
    sonicGeo.rotateZ(-Math.PI / 2);
    const sonicCone = new THREE.Mesh(
      sonicGeo,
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

    const boostLight = new THREE.PointLight(cosmetics.boostColor, 0, 10);
    boostLight.position.set(-1.6, 0.42, 0);
    modelOffset.add(boostLight);

    const shadowBlob = this.createShadowBlob(1.4);
    if (addShadow) this.scene.add(shadowBlob);

    const nameSprite = this.createNameplate(name, team);
    if (addShadow) this.scene.add(nameSprite);

    const vis: CarVisual = {
      root,
      bodyPivot,
      modelOffset,
      modelRoot: null,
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
      flameCoreL,
      flameCoreR,
      underglow,
      flipRing,
      sonicCone,
      shadowBlob,
      nameSprite,
      boostLight,
      cachedName: name,
    };

    this.mountCarModel(vis, cosmetics.modelId, cosmetics.paintHex, cosmetics.boostColor, vis.wrapId);
    return vis;
  }

  private createNameplate(name: string, team: Team): THREE.Sprite {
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
    ctx.fillStyle = grad;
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
    ctx.fillText(name.slice(0, 14).toUpperCase(), 128, 33);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sprite.scale.set(3.0, 0.74, 1);
    return sprite;
  }

  private mountCarModel(vis: CarVisual, modelId: string, paintHex: string, boostHex: string, wrapId: string): void {
    vis.modelId = modelId;
    vis.paintHex = paintHex;
    vis.boostHex = boostHex;
    vis.wrapId = wrapId;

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
      this.loadCarModel(modelId);
      const fallback = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.7, 1.15),
        new THREE.MeshPhysicalMaterial({ color: paintHex, metalness: 0.65, roughness: 0.2, clearcoat: 1.0 })
      );
      fallback.position.y = 0.45;
      vis.modelRoot = fallback;
      vis.modelOffset.add(fallback);
      return;
    }

    vis.modelOffset.position.y = -PHYSICS.CAR_GROUND_R - entry.minY;

    // Position boost flames slightly higher on lifted Mega Hummer & Hex Crawler!
    const flameY = modelId === 'mega-hummer' || modelId === 'hex-crawler' ? 0.68 : 0.36;
    vis.flameOuterL.position.y = flameY;
    vis.flameOuterR.position.y = flameY;
    vis.flameCoreL.position.y = flameY;
    vis.flameCoreR.position.y = flameY;

    const clone = entry.scene.clone(true);
    const paintColor = new THREE.Color(paintHex);
    const boostColor = new THREE.Color(boostHex);
    const wrapTex = getCarWrapTexture(wrapId, paintHex);

    clone.traverse((child) => {
      if (child.name.includes('wheel_front')) vis.wheelFront = child;
      if (child.name.includes('wheel_back')) vis.wheelBack = child;
      if (child.name.includes('legs_a')) vis.legsA = child;
      if (child.name.includes('legs_b')) vis.legsB = child;

      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const applyMat = (orig: THREE.Material): THREE.Material => {
          const std = orig as THREE.MeshStandardMaterial;
          if (std.name.includes('CarPaint_Primary')) {
            return new THREE.MeshPhysicalMaterial({
              name: std.name,
              color: wrapTex ? new THREE.Color('#ffffff') : paintColor,
              map: wrapTex,
              metalness: wrapTex ? 0.36 : 0.52,
              roughness: 0.25,
              clearcoat: 0.85,
              clearcoatRoughness: 0.14,
              flatShading: false,
            });
          }
          if (std.name.includes('CarGlass')) {
            // Dielectric smoked dark tinted automotive glass (NOT metal chrome!)
            return new THREE.MeshPhysicalMaterial({
              name: std.name,
              color: new THREE.Color('#070b14'),
              metalness: 0.06,
              roughness: 0.06,
              clearcoat: 1.0,
              clearcoatRoughness: 0.05,
              flatShading: false,
            });
          }
          if (std.name.includes('CarTrim_Dark')) {
            return new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#141926'),
              metalness: 0.35,
              roughness: 0.52,
              flatShading: false,
            });
          }
          if (std.name.includes('CarPaint_Accent')) {
            return new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#273248'),
              metalness: 0.72,
              roughness: 0.28,
              flatShading: false,
            });
          }
          if (std.name.includes('CarTire')) {
            return new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#141720'),
              metalness: 0.04,
              roughness: 0.86,
              flatShading: false,
            });
          }
          if (std.name.includes('CarRim')) {
            return new THREE.MeshStandardMaterial({
              name: std.name,
              color: new THREE.Color('#dce3ee'),
              metalness: 0.88,
              roughness: 0.2,
              flatShading: false,
            });
          }
          if (std.name.includes('CarThrusterGlow')) {
            const m = std.clone();
            m.color.copy(boostColor);
            m.emissive.copy(boostColor);
            m.emissiveIntensity = 2.8;
            vis.thrusterMat = m;
            return m;
          }
          return std.clone();
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(applyMat);
        } else if (mesh.material) {
          mesh.material = applyMat(mesh.material);
        }
      }
    });

    (vis.flameOuterL.material as THREE.MeshBasicMaterial).color.copy(boostColor);
    (vis.underglow.material as THREE.MeshBasicMaterial).color.copy(paintColor);
    vis.boostLight.color.copy(boostColor);

    vis.modelRoot = clone;
    vis.modelOffset.add(clone);
  }

  setMode(mode: 'showcase' | 'match', cosmetics?: CarCosmetics): void {
    this.mode = mode;
    this.showcaseGroup.visible = mode === 'showcase';
    this.ballRoot.visible = mode === 'match';
    this.ballShadow.visible = mode === 'match';
    this.ballTrailMesh.visible = mode === 'match';

    for (const vis of this.carVisuals.values()) {
      vis.root.visible = mode === 'match';
      vis.shadowBlob.visible = mode === 'match';
      vis.nameSprite.visible = mode === 'match';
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
      this.showcaseRingMat.color.set(cosmetics.paintHex);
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
        this.spawnBurst(evt.x, evt.y, 0, col, count, 12 + (evt.power ?? 0.5) * 11);
        if (evt.shotType && evt.shotType !== 'normal') {
          this.spawnShockwave(evt.x, evt.y, 0, col, 5.4, 0.36);
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.48);
          this.crowdExcitement = Math.max(this.crowdExcitement, 0.55);
        } else {
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.16 * (evt.power ?? 0.5));
        }
      } else if (evt.type === 'flip_reset' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnShockwave(evt.x, evt.y, 0, '#00f5ff', 3.8, 0.34);
        this.spawnBurst(evt.x, evt.y, 0, '#00f5ff', 24, 10);
      } else if (evt.type === 'dodge' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnBurst(evt.x, evt.y, 0, '#ffffff', 12, 7.5);
      } else if (evt.type === 'goal' && evt.x !== undefined && evt.y !== undefined) {
        const primary = evt.team === 'blue' ? '#00f0ff' : '#ff6a00';
        const secondary = evt.team === 'blue' ? '#ff2a9d' : '#ffd000';
        this.spawnShockwave(evt.x, evt.y, 0, primary, 20.0, 0.9);
        this.spawnShockwave(evt.x, evt.y, 0, secondary, 13.5, 0.65);
        this.spawnBurst(evt.x, evt.y, 0, primary, 120, 26);
        this.spawnBurst(evt.x, evt.y, 0, secondary, 85, 21);
        this.shakeIntensity = 1.55;
        this.crowdExcitement = 1.0;
      }
    }
  }

  private spawnBurst(x: number, y: number, z: number, hex: string, count: number, speed: number): void {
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
        p.maxLife = 0.26 + Math.random() * 0.48;
        p.life = p.maxLife;
        p.size = 0.72 + Math.random() * 1.3;
        p.r = col.r; p.g = col.g; p.b = col.b;
        p.gravity = -12.0;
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
          p.x = car.x + backX + (Math.random() - 0.5) * 0.18;
          p.y = car.y + backY + (Math.random() - 0.5) * 0.18;
          p.z = (k === 0 ? 0.24 : -0.24) + (Math.random() - 0.5) * 0.1;
          p.vx = car.vx * 0.22 + backX * (6.5 + Math.random() * 5.5) + (Math.random() - 0.5) * 1.8;
          p.vy = car.vy * 0.22 + backY * (6.5 + Math.random() * 5.5) + (Math.random() - 0.5) * 1.8;
          p.vz = (Math.random() - 0.5) * 1.4;
          p.maxLife = 0.2 + Math.random() * 0.18;
          p.life = p.maxLife;
          p.size = 0.75 + Math.random() * 0.9;
          p.r = Math.min(1, col.r + 0.18);
          p.g = Math.min(1, col.g + 0.18);
          p.b = Math.min(1, col.b + 0.18);
          p.gravity = 0;
          break;
        }
      }
    }
  }

  private spawnShockwave(x: number, y: number, z: number, hex: string, maxScale: number, maxLife: number): void {
    const geo = new THREE.RingGeometry(0.7, 1.0, 32);
    const mat = new THREE.MeshBasicMaterial({
      color: hex,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z + 0.15);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, life: maxLife, maxLife, maxScale });
  }

  private animateCrawlerLegs(vis: CarVisual, phase: number, airborne: boolean): void {
    if (!vis.legsA || !vis.legsB) return;
    if (airborne) {
      // Tuck spider legs sleekly back when flying through the air!
      vis.legsA.rotation.z = -0.32;
      vis.legsB.rotation.z = -0.32;
      vis.legsA.position.y = 0.58;
      vis.legsB.position.y = 0.58;
    } else {
      // Lively alternating 6-legged tripod scurrying gait!
      const s = Math.sin(phase * 2.4);
      vis.legsA.rotation.z = s * 0.24;
      vis.legsB.rotation.z = -s * 0.24;
      vis.legsA.position.y = 0.56 + Math.max(0, s) * 0.12;
      vis.legsB.position.y = 0.56 + Math.max(0, -s) * 0.12;
    }
  }

  render(dt: number, state: MatchState | null, localPlayerId: string | null): void {
    this.clockSec += dt;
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
      this.camera.position.lerp(new THREE.Vector3(0.45, 2.38, 7.3), Math.min(1, dt * 5));
      this.camera.lookAt(0, 1.0, 0);
      this.updateJumbotron(0, 0, '67LORD ARENA');
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (!state) {
      this.renderer.render(this.scene, this.camera);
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

    const goalPulse = state.phase === 'goal' ? 0.55 + Math.sin(this.clockSec * 22) * 0.22 : 0.28;
    this.blueGoalBarrierMat.opacity = state.lastScorerTeam === 'orange' ? goalPulse : 0.28;
    this.orangeGoalBarrierMat.opacity = state.lastScorerTeam === 'blue' ? goalPulse : 0.28;

    const activeIds = new Set<string>();
    let focusCar: CarState | null = null;

    for (const car of state.cars) {
      activeIds.add(car.id);
      if (car.id === localPlayerId) focusCar = car;

      const wrapId = car.cosmetics.wrapId ?? '67lord';
      let vis = this.carVisuals.get(car.id);
      if (!vis) {
        vis = this.createCarVisual(car.name, car.team, car.cosmetics, true);
        this.carVisuals.set(car.id, vis);
        this.scene.add(vis.root);
      } else {
        if (vis.modelId !== car.cosmetics.modelId || vis.paintHex !== car.cosmetics.paintHex || vis.wrapId !== wrapId) {
          this.mountCarModel(vis, car.cosmetics.modelId, car.cosmetics.paintHex, car.cosmetics.boostColor, wrapId);
        }
        if (vis.cachedName !== car.name) {
          this.scene.remove(vis.nameSprite);
          vis.nameSprite = this.createNameplate(car.name, car.team);
          this.scene.add(vis.nameSprite);
          vis.cachedName = car.name;
        }
      }

      vis.root.visible = true;
      vis.shadowBlob.visible = true;
      vis.nameSprite.visible = true;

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
      vis.flameCoreL.visible = boosting;
      vis.flameCoreR.visible = boosting;
      if (boosting) {
        const flicker = 0.85 + Math.random() * 0.65;
        vis.flameOuterL.scale.set(flicker, 1.0, 1.0);
        vis.flameOuterR.scale.set(flicker, 1.0, 1.0);
        vis.flameCoreL.scale.set(flicker * 0.9, 0.92, 0.92);
        vis.flameCoreR.scale.set(flicker * 0.9, 0.92, 0.92);
        vis.boostLight.intensity = 6.5;
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 6.8;
        this.spawnBoostParticle(car);
      } else {
        vis.boostLight.intensity = 0;
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 2.0;
      }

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
        this.carVisuals.delete(id);
      }
    }

    this.syncBall(state.ball);

    if (!focusCar && state.cars.length > 0) focusCar = state.cars[0];
    this.updateMatchCamera(dt, state.ball, focusCar);

    this.renderer.render(this.scene, this.camera);
  }

  private updateStadiumAmbient(dt: number): void {
    // Animate LAVATRICE spinning drum & cheering bounce!
    const hype = this.crowdExcitement;
    if (this.lavatriceDrum) {
      this.lavatriceDrum.rotation.z -= dt * (3.2 + hype * 14.0);
    }
    this.lavatriceGroup.position.y = 4.6 + Math.abs(Math.sin(this.clockSec * (2.6 + hype * 8.0))) * (0.32 + hype * 1.1);
    this.lavatriceGroup.rotation.z = Math.sin(this.clockSec * (2.2 + hype * 5.0)) * (0.04 + hype * 0.09);

    // Animate JUDGMENTAL FRIDGE subtle sway & REBEL BROCCOLI jumping!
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
    const bounceAmp = 0.15 + this.crowdExcitement * 0.7;
    const bounceFreq = 2.8 + this.crowdExcitement * 9.0;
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

  private syncBall(ball: BallState): void {
    this.ballRoot.position.set(ball.x, ball.y, 0);
    this.ballMeshGroup.rotation.set(ball.rotX, 0, ball.rotZ);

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

    if (this.ballCoreMat) {
      this.ballCoreMat.emissive.set(accentHex);
      this.ballCoreMat.emissiveIntensity = 3.4 + ball.hitFlash * 5.0;
    }
    this.ballLight.color.set(accentHex);
    this.ballLight.intensity = 4.4 + ball.hitFlash * 5.5;
    (this.ballHalo.material as THREE.SpriteMaterial).color.set(accentHex);
    (this.ballHalo.material as THREE.SpriteMaterial).opacity = 0.38 + ball.hitFlash * 0.35;

    const bAlt = Math.max(0.28, 1.0 - ball.y / 21.0);
    this.ballShadow.position.set(ball.x, 0.035, 0);
    this.ballShadow.scale.setScalar(bAlt);
    (this.ballShadow.material as THREE.MeshBasicMaterial).opacity = bAlt * 0.72;

    this.ballTrailPts.unshift(new THREE.Vector3(ball.x, ball.y, 0));
    if (this.ballTrailPts.length > TRAIL_SEGMENTS) this.ballTrailPts.pop();

    const posAttr = this.ballTrailGeo.getAttribute('position') as THREE.BufferAttribute;
    const speedNorm = Math.min(1, Math.hypot(ball.vx, ball.vy) / 25.0);
    const maxWidth = 0.48 + speedNorm * 0.78;

    for (let i = 0; i < TRAIL_SEGMENTS; i++) {
      const p = this.ballTrailPts[Math.min(i, this.ballTrailPts.length - 1)] ?? new THREE.Vector3(ball.x, ball.y, 0);
      const next = this.ballTrailPts[Math.min(i + 1, this.ballTrailPts.length - 1)] ?? p;
      const dx = p.x - next.x;
      const dy = p.y - next.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const taper = (1 - i / (TRAIL_SEGMENTS - 1)) * maxWidth;

      posAttr.setXYZ(i * 2, p.x + nx * taper, p.y + ny * taper, -0.05);
      posAttr.setXYZ(i * 2 + 1, p.x - nx * taper, p.y - ny * taper, -0.05);
    }
    posAttr.needsUpdate = true;
    this.ballTrailMat.color.set(accentHex);
    this.ballTrailMat.opacity = 0.28 + speedNorm * 0.5;
  }

  private updateMatchCamera(dt: number, ball: BallState, car: CarState | null): void {
    const fx = car ? ball.x * 0.58 + car.x * 0.42 : ball.x;
    const fy = car ? ball.y * 0.56 + car.y * 0.44 : ball.y;
    const spanX = car ? Math.abs(ball.x - car.x) : 10;
    const spanY = car ? Math.abs(ball.y - car.y) : 8;

    const aspectBoost = this.camera.aspect < 1.3 ? 13.0 : this.camera.aspect < 1.85 ? 5.0 : 1.5;
    const targetZ = Math.min(50, Math.max(29.5, 29.5 + spanX * 0.44 + spanY * 0.38 + aspectBoost));

    const clampedX = Math.max(-11.0, Math.min(11.0, fx * 0.52));
    const clampedY = Math.max(7.2, Math.min(13.2, fy * 0.55 + 3.8));

    const smooth = Math.min(1, dt * 7.5);
    this.camTarget.x += (clampedX - this.camTarget.x) * smooth;
    this.camTarget.y += (clampedY - this.camTarget.y) * smooth;

    const desiredPosX = this.camTarget.x * 0.88;
    const desiredPosY = this.camTarget.y + 1.5;
    this.camPos.x += (desiredPosX - this.camPos.x) * smooth;
    this.camPos.y += (desiredPosY - this.camPos.y) * smooth;
    this.camPos.z += (targetZ - this.camPos.z) * Math.min(1, dt * 5.0);

    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.01) {
      sx = (Math.random() - 0.5) * this.shakeIntensity;
      sy = (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 3.4);
    }

    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.lookAt(this.camTarget.x, this.camTarget.y - 0.4, 0);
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
      const sc = p.size * t;
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.life * 6, p.life * 4, 0);
      this.dummy.scale.set(sc, sc, sc);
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
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) {
        this.scene.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        (sw.mesh.material as THREE.Material).dispose();
        this.shockwaves.splice(i, 1);
        continue;
      }
      const progress = 1.0 - sw.life / sw.maxLife;
      const scale = 0.5 + progress * sw.maxScale;
      sw.mesh.scale.setScalar(scale);
      (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1.0 - progress) * 0.9;
    }
  }
}
