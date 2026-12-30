import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  ARENA,
  BallState,
  CarCosmetics,
  CarState,
  GameEvent,
  MatchState,
  PHYSICS,
  Team,
} from '@turbo-swipe/shared';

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
  wheelFront: THREE.Object3D | null;
  wheelBack: THREE.Object3D | null;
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

const MAX_PARTICLES = 480;
const TRAIL_SEGMENTS = 22;
const CROWD_COUNT = 280;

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

  // Tapered 3D ribbon trail (replaces 1px WebGL line for lush AAA ball streak!)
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

  // Arena dynamic visuals
  private blueGoalBarrierMat!: THREE.MeshBasicMaterial;
  private orangeGoalBarrierMat!: THREE.MeshBasicMaterial;
  private spotlights: THREE.Mesh[] = [];
  private crowdMesh!: THREE.InstancedMesh;
  private crowdBasePos: { x: number; y: number; z: number; phase: number; r: number; g: number; b: number }[] = [];
  private crowdExcitement = 0;
  private boostPadRings: THREE.Mesh[] = [];

  private jumbotronCanvas!: HTMLCanvasElement;
  private jumbotronCtx!: CanvasRenderingContext2D;
  private jumbotronTex!: THREE.CanvasTexture;
  private lastJumbotronKey = '';

  // Single-draw-call instanced GPU particle system
  private particles: Particle[] = [];
  private particleMesh: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private shockwaves: Shockwave[] = [];
  private glowTex: THREE.CanvasTexture;

  // Camera
  private camPos = new THREE.Vector3(0, 10, 36);
  private camTarget = new THREE.Vector3(0, 7.5, 0);
  private shakeIntensity = 0;
  private clockSec = 0;

  // iPhone 17+ ProMotion adaptive DPR (up to 3x Super Retina XDR like critter-crate!)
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
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.applyPixelRatio();

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#090e26', 0.0052);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.25, 280);

    // Procedural Studio PMREM Environment for automotive clearcoat reflections
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
    this.scene.environment = envTex;
    this.scene.environmentIntensity = 1.05;
    pmrem.dispose();

    this.glowTex = this.createRadialGlowTexture();

    this.buildSkyDome();
    this.setupLighting();
    this.buildArena();

    // Ball setup
    this.ballShadow = this.createShadowBlob(1.75);
    this.scene.add(this.ballShadow);
    this.ballLight = new THREE.PointLight('#38bdf8', 5.0, 14);
    this.ballRoot.add(this.ballLight);

    this.ballHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: '#38bdf8',
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.ballHalo.scale.set(4.6, 4.6, 1);
    this.ballRoot.add(this.ballHalo);
    this.ballRoot.add(this.ballMeshGroup);
    this.scene.add(this.ballRoot);

    // Tapered 3D glowing ribbon trail for the ball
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
      color: '#38bdf8',
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ballTrailMesh = new THREE.Mesh(this.ballTrailGeo, this.ballTrailMat);
    this.ballTrailMesh.frustumCulled = false;
    this.scene.add(this.ballTrailMesh);

    // Showcase turntable
    this.buildShowcaseTurntable();
    this.scene.add(this.showcaseGroup);

    // Single-draw-call Instanced Particle Pool (additive glowing sparks & flames!)
    const pGeo = new THREE.OctahedronGeometry(0.19, 0);
    const pMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, MAX_PARTICLES);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.frustumCulled = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: -50,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
        size: 0.1,
        r: 1,
        g: 1,
        b: 1,
        gravity: 0,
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
    // Support full iPhone 17 Pro 3x Super Retina XDR in Ultra mode!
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
    g.addColorStop(0.28, 'rgba(255,255,255,0.68)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildSkyDome(): void {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#04081c');
    grad.addColorStop(0.35, '#0c1642');
    grad.addColorStop(0.62, '#1f1c52');
    grad.addColorStop(0.78, '#3b1e58');
    grad.addColorStop(0.92, '#15254d');
    grad.addColorStop(1.0, '#060c1f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle team aurora washes on left (cyan) & right (sunset orange)
    const blueWash = ctx.createRadialGradient(110, 165, 10, 110, 165, 165);
    blueWash.addColorStop(0, 'rgba(0, 212, 255, 0.35)');
    blueWash.addColorStop(1, 'rgba(0, 212, 255, 0)');
    ctx.fillStyle = blueWash;
    ctx.fillRect(0, 0, 512, 256);

    const orangeWash = ctx.createRadialGradient(400, 165, 10, 400, 165, 165);
    orangeWash.addColorStop(0, 'rgba(255, 106, 0, 0.36)');
    orangeWash.addColorStop(1, 'rgba(255, 106, 0, 0)');
    ctx.fillStyle = orangeWash;
    ctx.fillRect(0, 0, 512, 256);

    // Crisp starfield in upper sky
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 160; i++) {
      const sx = (i * 97.3) % 512;
      const sy = (i * 43.1) % 125;
      const r = i % 5 === 0 ? 1.5 : 0.85;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const skyTex = new THREE.CanvasTexture(c);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(180, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(sky);
  }

  private setupLighting(): void {
    // Rich 3-point stadium lighting (inspired by critter-crate's hemi + key shadow sun + cool rim fill)
    const hemi = new THREE.HemisphereLight('#c4e4ff', '#1b1d3d', 1.35);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight('#fff8ee', 2.25);
    this.sunLight.position.set(10, 32, 22);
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

    const rimFill = new THREE.DirectionalLight('#7dd3fc', 0.85);
    rimFill.position.set(-16, 14, -18);
    this.scene.add(rimFill);

    const blueGoalLight = new THREE.PointLight('#00d4ff', 52, 46, 1.35);
    blueGoalLight.position.set(-ARENA.HALF_W + 3.5, 9.5, 6);
    this.scene.add(blueGoalLight);

    const orangeGoalLight = new THREE.PointLight('#ff6a00', 52, 46, 1.35);
    orangeGoalLight.position.set(ARENA.HALF_W - 3.5, 9.5, 6);
    this.scene.add(orangeGoalLight);
  }

  private createPitchTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d')!;

    // Rich dark emerald-indigo futuristic turf base with team side washes
    const baseGrad = ctx.createLinearGradient(0, 0, 1024, 0);
    baseGrad.addColorStop(0.0, '#072b47');
    baseGrad.addColorStop(0.22, '#0a2b3d');
    baseGrad.addColorStop(0.5, '#0b2b34');
    baseGrad.addColorStop(0.78, '#2b201b');
    baseGrad.addColorStop(1.0, '#441a0b');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Alternating mowed stadium grass / holographic turf stripes
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.045)' : 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(i * 64, 0, 64, 512);
    }

    // Crisp neon tech-grid lines
    ctx.strokeStyle = 'rgba(148, 210, 255, 0.14)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Glowing sideline strips (blue left, orange right)
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(0, 14, 512, 8);
    ctx.fillRect(0, 490, 512, 8);
    ctx.fillStyle = '#ff6a00';
    ctx.fillRect(512, 14, 512, 8);
    ctx.fillRect(512, 490, 512, 8);

    // Penalty box markings
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 110, 145, 292);
    ctx.strokeStyle = 'rgba(255, 106, 0, 0.55)';
    ctx.strokeRect(869, 110, 145, 292);

    // Center line & glowing double center ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(512, 16);
    ctx.lineTo(512, 496);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(512, 256, 94, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(512, 256, 72, 0, Math.PI * 2);
    ctx.stroke();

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

    // 1. Glossy reflective pitch floor (receives real-time car & ball shadows!)
    const floorMat = new THREE.MeshStandardMaterial({
      map: this.createPitchTexture(),
      roughness: 0.28,
      metalness: 0.32,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth + 1.5), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // 2. Holographic glowing boost pads embedded along the pitch
    for (const px of [-15, -7, 7, 15]) {
      const col = px < 0 ? '#00d4ff' : '#ff6a00';
      const padBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.15, 0.08, 6),
        new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.85, roughness: 0.2 })
      );
      padBase.position.set(px, 0.02, 0);
      this.scene.add(padBase);

      const padRing = new THREE.Mesh(
        new THREE.RingGeometry(0.58, 0.84, 6),
        new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      padRing.rotation.x = -Math.PI / 2;
      padRing.position.set(px, 0.07, 0);
      this.scene.add(padRing);
      this.boostPadRings.push(padRing);
    }

    // 3. Translucent Glass Ceiling with metallic ribs
    const ceilMat = new THREE.MeshStandardMaterial({
      color: '#0e1b3b',
      roughness: 0.25,
      metalness: 0.72,
      transparent: true,
      opacity: 0.55,
    });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 - cr * 2 + 1.5, depth), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, h, 0);
    this.scene.add(ceil);

    // 4. Curved Corner Ramps with team-colored metallic sheen!
    const cornerSpecs: [number, number, number, string][] = [
      [-hw + cr, cr, Math.PI, '#0c2342'],
      [hw - cr, cr, Math.PI * 1.5, '#3b1c12'],
      [hw - cr, h - cr, 0, '#2a1829'],
      [-hw + cr, h - cr, Math.PI * 0.5, '#122142'],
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
      const mat = new THREE.MeshStandardMaterial({
        color: tintHex,
        roughness: 0.28,
        metalness: 0.68,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }

    // 5. Side Walls (below and above goals)
    const lowerWallH = ARENA.GOAL_BOTTOM - cr;
    const upperWallH = h - cr - ARENA.GOAL_TOP;
    for (const side of [-1, 1]) {
      const wx = side * hw;
      const wMat = new THREE.MeshStandardMaterial({
        color: side < 0 ? '#0d2240' : '#351b14',
        roughness: 0.3,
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

    // 6. Sculpted 3D Steel Structural Arena Ribs with Glowing LED Strips!
    const ribMat = new THREE.MeshStandardMaterial({ color: '#1b2744', metalness: 0.85, roughness: 0.25 });
    for (let rx = -16; rx <= 16; rx += 8) {
      const ledColor = rx < 0 ? '#00d4ff' : rx > 0 ? '#ff6a00' : '#ffffff';
      const ledMat = new THREE.MeshBasicMaterial({ color: ledColor });
      // Ceiling beam
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, depth + 0.6), ribMat);
      topBeam.position.set(rx, h + 0.18, 0);
      this.scene.add(topBeam);
      // Glowing strip on underside of beam
      const topLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, depth), ledMat);
      topLed.position.set(rx, h - 0.02, 0);
      this.scene.add(topLed);
      // Back glass vertical pillar
      const backPillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, h, 0.42), ribMat);
      backPillar.position.set(rx, h * 0.5, -halfD - 0.25);
      this.scene.add(backPillar);
    }

    // 7. Elevated 3D Goals with glowing plasma frames
    this.blueGoalBarrierMat = this.buildGoal(-1, '#00d4ff', depth * 0.82);
    this.orangeGoalBarrierMat = this.buildGoal(1, '#ff6a00', depth * 0.82);

    // 8. Luminous 3D Tube Perimeter Rim (split Blue left / Orange right!)
    this.buildTubeNeonRim(hw, h, cr, halfD - 0.1);
    this.buildTubeNeonRim(hw, h, cr, -halfD + 0.1);

    // 9. Stadium Bowl, Volumetric Spotlights, Animated Crowd & Live 3D Jumbotron
    this.buildStadiumBackdrop(hw, h, halfD);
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
      emissiveIntensity: 3.0,
      roughness: 0.15,
      metalness: 0.5,
    });
    const darkFrame = new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.88, roughness: 0.2 });

    // Glowing crossbar & bottom sill
    const barGeo = new THREE.CylinderGeometry(0.26, 0.26, goalZDepth, 12);
    barGeo.rotateX(Math.PI / 2);

    const topBar = new THREE.Mesh(barGeo, neonMat);
    topBar.position.set(side * hw, gTop, 0);
    group.add(topBar);

    const botBar = new THREE.Mesh(barGeo, neonMat);
    botBar.position.set(side * hw, gBot, 0);
    group.add(botBar);

    // Vertical glowing front goalposts
    const vPostGeo = new THREE.CylinderGeometry(0.2, 0.2, gH, 10);
    for (const pz of [-goalZDepth * 0.5, goalZDepth * 0.5]) {
      const post = new THREE.Mesh(vPostGeo, neonMat);
      post.position.set(side * hw, gBot + gH * 0.5, pz);
      group.add(post);
    }

    // Solid metallic goal floor & roof housing
    const plateGeo = new THREE.BoxGeometry(gD, 0.28, goalZDepth);
    const gFloor = new THREE.Mesh(plateGeo, darkFrame);
    gFloor.position.set(side * (hw + gD * 0.5), gBot - 0.14, 0);
    group.add(gFloor);

    const gCeil = new THREE.Mesh(plateGeo, darkFrame);
    gCeil.position.set(side * (hw + gD * 0.5), gTop + 0.14, 0);
    group.add(gCeil);

    // Translucent holographic goal net
    const barrierMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.28,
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

    // Crisp illuminated energy net lattice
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
        new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 })
      )
    );

    this.scene.add(group);
    return barrierMat;
  }

  private buildTubeNeonRim(hw: number, h: number, cr: number, z: number): void {
    // Split perimeter into Left (Cyan Blue) and Right (Solar Orange) glowing tubes!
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
    buildHalf(-1, '#00d4ff');
    buildHalf(1, '#ff6a00');
  }

  private addNeonTube(points: THREE.Vector3[], colorHex: string): void {
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, 24, 0.11, 6, false);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    this.scene.add(new THREE.Mesh(geo, mat));
  }

  private buildStadiumBackdrop(hw: number, h: number, halfD: number): void {
    const stadium = new THREE.Group();

    const standMat = new THREE.MeshStandardMaterial({ color: '#0f1833', roughness: 0.55, metalness: 0.48 });
    const blueStripMat = new THREE.MeshBasicMaterial({ color: '#00d4ff' });
    const orangeStripMat = new THREE.MeshBasicMaterial({ color: '#ff6a00' });

    for (let tier = 0; tier < 4; tier++) {
      const y = 2.2 + tier * 4.4;
      const z = -halfD - 7.5 - tier * 4.2;
      const bench = new THREE.Mesh(new THREE.BoxGeometry(hw * 2.9, 1.5, 2.8), standMat);
      bench.position.set(0, y, z);
      stadium.add(bench);

      const leftLed = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.42, 0.24, 0.24), blueStripMat);
      leftLed.position.set(-hw * 0.72, y + 0.76, z + 1.45);
      stadium.add(leftLed);

      const rightLed = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.42, 0.24, 0.24), orangeStripMat);
      rightLed.position.set(hw * 0.72, y + 0.76, z + 1.45);
      stadium.add(rightLed);
    }

    // Animated Instanced Stadium Crowd Light-Sticks (1 single draw call!)
    const crowdGeo = new THREE.SphereGeometry(0.24, 6, 5);
    const crowdMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    this.crowdMesh = new THREE.InstancedMesh(crowdGeo, crowdMat, CROWD_COUNT);
    for (let i = 0; i < CROWD_COUNT; i++) {
      const tier = i % 4;
      const x = ((i * 19.37) % (hw * 2.6)) - hw * 1.3;
      const y = 3.25 + tier * 4.4 + (i % 3) * 0.16;
      const z = -halfD - 6.8 - tier * 4.2;
      const isBlue = x < 0;
      const col = new THREE.Color(
        i % 7 === 0 ? '#ffffff' : isBlue ? (i % 2 === 0 ? '#00d4ff' : '#38bdf8') : i % 2 === 0 ? '#ff6a00' : '#facc15'
      );
      this.crowdBasePos.push({ x, y, z, phase: i * 0.73, r: col.r, g: col.g, b: col.b });
      this.dummy.position.set(x, y, z);
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      this.crowdMesh.setMatrixAt(i, this.dummy.matrix);
      this.crowdMesh.setColorAt(i, col);
    }
    stadium.add(this.crowdMesh);

    // Towering Floodlight Pylons + Volumetric Translucent Light Cones!
    const pylonMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.8, roughness: 0.25 });
    const lampMat = new THREE.MeshBasicMaterial({ color: '#f0f9ff' });
    const beamGeo = new THREE.ConeGeometry(8.5, 34, 16, 1, true);
    beamGeo.translate(0, -17, 0);

    for (const sx of [-26, -12, 12, 26]) {
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.95, 30, 0.95), pylonMat);
      pole.position.set(sx, 15, -halfD - 18);
      stadium.add(pole);

      const lamp = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.3, 0.7), lampMat);
      lamp.position.set(sx, 29.2, -halfD - 17.3);
      stadium.add(lamp);

      // Additive lamp lens-flare halo
      const flare = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: sx < 0 ? '#7dd3fc' : '#fed7aa',
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      flare.position.set(sx, 29.2, -halfD - 16.7);
      flare.scale.set(11, 6, 1);
      stadium.add(flare);

      // Volumetric sweeping spotlight beam
      const beam = new THREE.Mesh(
        beamGeo,
        new THREE.MeshBasicMaterial({
          color: sx < 0 ? '#38bdf8' : '#fb923c',
          transparent: true,
          opacity: 0.055,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      beam.position.set(sx, 29.0, -halfD - 17.0);
      beam.rotation.x = 0.34;
      beam.rotation.z = sx < 0 ? -0.25 : 0.25;
      stadium.add(beam);
      this.spotlights.push(beam);
    }

    // Live 3D Jumbotron Scoreboard
    this.jumbotronCanvas = document.createElement('canvas');
    this.jumbotronCanvas.width = 512;
    this.jumbotronCanvas.height = 192;
    this.jumbotronCtx = this.jumbotronCanvas.getContext('2d')!;
    this.jumbotronTex = new THREE.CanvasTexture(this.jumbotronCanvas);
    this.jumbotronTex.colorSpace = THREE.SRGBColorSpace;
    this.updateJumbotron(0, 0, 'TURBO SWIPE');

    const jumboFrame = new THREE.Mesh(
      new THREE.BoxGeometry(17.8, 7.0, 0.8),
      new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.88, roughness: 0.18 })
    );
    jumboFrame.position.set(0, h * 0.62, -halfD - 11.6);
    stadium.add(jumboFrame);

    const jumboScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(16.8, 6.1),
      new THREE.MeshBasicMaterial({ map: this.jumbotronTex })
    );
    jumboScreen.position.set(0, h * 0.62, -halfD - 11.15);
    stadium.add(jumboScreen);

    // Cyberpunk Skyline Towers with Glowing Rooftop Beacons
    const towerMat = new THREE.MeshStandardMaterial({ color: '#0a122b', roughness: 0.6, metalness: 0.45 });
    for (let i = -9; i <= 9; i++) {
      const th = 16 + ((Math.abs(i * 37) % 21) * 1.45);
      const tw = 3.2 + (Math.abs(i * 13) % 4);
      const tx = i * 6.8;
      const tz = -halfD - 38 - (Math.abs(i) % 3) * 7;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(tw, th, 4), towerMat);
      tower.position.set(tx, th * 0.5 - 4, tz);
      stadium.add(tower);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(tw * 0.85, 0.35, 0.35),
        i < 0 ? blueStripMat : orangeStripMat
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
    ctx.fillStyle = '#050b1d';
    ctx.fillRect(0, 0, 512, 192);

    const bGrad = ctx.createLinearGradient(0, 0, 230, 0);
    bGrad.addColorStop(0, 'rgba(0, 212, 255, 0.52)');
    bGrad.addColorStop(1, 'rgba(0, 212, 255, 0)');
    ctx.fillStyle = bGrad;
    ctx.fillRect(0, 0, 240, 192);

    const oGrad = ctx.createLinearGradient(272, 0, 512, 0);
    oGrad.addColorStop(0, 'rgba(255, 106, 0, 0)');
    oGrad.addColorStop(1, 'rgba(255, 106, 0, 0.52)');
    ctx.fillStyle = oGrad;
    ctx.fillRect(272, 0, 240, 192);

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 184);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(subtitle, 256, 38);

    ctx.fillStyle = '#38bdf8';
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
      new THREE.MeshStandardMaterial({ color: '#111a33', metalness: 0.88, roughness: 0.16 })
    );
    pad.position.set(0, 0.14, 0);
    pad.receiveShadow = true;
    this.showcaseGroup.add(pad);

    this.showcaseRingMat = new THREE.MeshBasicMaterial({ color: '#00d4ff' });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.32, 0.075, 12, 56), this.showcaseRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.29, 0);
    this.showcaseGroup.add(ring);

    // Subtle glowing floor halo around turntable
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 11),
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: '#00d4ff',
        transparent: true,
        opacity: 0.35,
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

    for (const id of ['apex-gt', 'hyper-viper', 'octane-sedan', 'turbo-hatch', 'interceptor', 'titan-suv']) {
      this.loadCarModel(id);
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
            metalness: 0.65,
            roughness: 0.22,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1,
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
      `models/${modelId}.glb`,
      (gltf) => {
        // Measure exact bottom of tires so EVERY car sits pixel-flush on the ground!
        gltf.scene.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const minY = Number.isFinite(box.min.y) ? box.min.y : 0;
        this.carTemplates.set(modelId, { scene: gltf.scene, minY });
        this.loadingModels.delete(modelId);

        if (this.showcaseCarVisual && this.showcaseCarVisual.modelId === modelId) {
          this.mountCarModel(this.showcaseCarVisual, modelId, this.showcaseCarVisual.paintHex, this.showcaseCarVisual.boostHex);
        }
        for (const vis of this.carVisuals.values()) {
          if (vis.modelId === modelId) {
            this.mountCarModel(vis, modelId, vis.paintHex, vis.boostHex);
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
    // Clean rotation hierarchy that guarantees wheels NEVER sink below floor/walls/ceiling:
    //   root (pos = car.x, car.y; rot.z = car.angle)
    //     -> bodyPivot (pos = 0,0,0; rot.x = facingFlip + airRoll)
    //       -> modelOffset (pos.y = -CAR_GROUND_R - minY) -> car GLB (tires strictly at local y = -CAR_GROUND_R!)
    const root = new THREE.Group();
    const bodyPivot = new THREE.Group();
    const modelOffset = new THREE.Group();
    modelOffset.position.y = -PHYSICS.CAR_GROUND_R;
    bodyPivot.add(modelOffset);
    root.add(bodyPivot);

    // Layered dual-cone rocket boost flames (white-hot core + colored plasma plume!)
    const outerGeo = new THREE.ConeGeometry(0.21, 1.55, 8);
    outerGeo.rotateZ(Math.PI / 2);
    outerGeo.translate(-0.78, 0, 0);
    const outerMat = new THREE.MeshBasicMaterial({
      color: cosmetics.boostColor,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const coreGeo = new THREE.ConeGeometry(0.11, 0.95, 8);
    coreGeo.rotateZ(Math.PI / 2);
    coreGeo.translate(-0.48, 0, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const flameOuterL = new THREE.Mesh(outerGeo, outerMat);
    flameOuterL.position.set(-1.26, 0.36, 0.24);
    flameOuterL.visible = false;
    modelOffset.add(flameOuterL);

    const flameOuterR = new THREE.Mesh(outerGeo, outerMat);
    flameOuterR.position.set(-1.26, 0.36, -0.24);
    flameOuterR.visible = false;
    modelOffset.add(flameOuterR);

    const flameCoreL = new THREE.Mesh(coreGeo, coreMat);
    flameCoreL.position.set(-1.26, 0.36, 0.24);
    flameCoreL.visible = false;
    modelOffset.add(flameCoreL);

    const flameCoreR = new THREE.Mesh(coreGeo, coreMat);
    flameCoreR.position.set(-1.26, 0.36, -0.24);
    flameCoreR.visible = false;
    modelOffset.add(flameCoreR);

    // Neon car underglow strip!
    const underglow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 1.7),
      new THREE.MeshBasicMaterial({
        map: this.glowTex,
        color: cosmetics.paintHex,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.04;
    modelOffset.add(underglow);

    // Airborne Flip-Ready halo ring
    const flipRing = new THREE.Mesh(
      new THREE.RingGeometry(0.86, 1.02, 24),
      new THREE.MeshBasicMaterial({
        color: team === 'blue' ? '#00f0ff' : '#ff8c00',
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    flipRing.rotation.x = -Math.PI / 2;
    flipRing.position.y = 0.05;
    modelOffset.add(flipRing);

    // Supersonic speed cone around nose
    const sonicGeo = new THREE.ConeGeometry(0.95, 1.8, 14, 1, true);
    sonicGeo.rotateZ(-Math.PI / 2);
    const sonicCone = new THREE.Mesh(
      sonicGeo,
      new THREE.MeshBasicMaterial({
        color: '#e0f2fe',
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sonicCone.position.set(0.6, 0.42, 0);
    sonicCone.visible = false;
    modelOffset.add(sonicCone);

    const boostLight = new THREE.PointLight(cosmetics.boostColor, 0, 9.5);
    boostLight.position.set(-1.6, 0.4, 0);
    modelOffset.add(boostLight);

    const shadowBlob = this.createShadowBlob(1.38);
    if (addShadow) this.scene.add(shadowBlob);

    const nameSprite = this.createNameplate(name, team);
    nameSprite.position.set(0, 1.75, 0);
    // Keep nameplate outside rotated bodyPivot so it ALWAYS stays horizontal & upright!
    const nameHolder = new THREE.Group();
    nameHolder.add(nameSprite);

    const vis: CarVisual = {
      root,
      bodyPivot,
      modelOffset,
      modelRoot: null,
      modelId: cosmetics.modelId,
      paintHex: cosmetics.paintHex,
      boostHex: cosmetics.boostColor,
      wheelFront: null,
      wheelBack: null,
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

    if (addShadow) this.scene.add(nameSprite);

    this.mountCarModel(vis, cosmetics.modelId, cosmetics.paintHex, cosmetics.boostColor);
    return vis;
  }

  private createNameplate(name: string, team: Team): THREE.Sprite {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createLinearGradient(24, 0, 232, 0);
    if (team === 'blue') {
      grad.addColorStop(0, 'rgba(0, 212, 255, 0.92)');
      grad.addColorStop(1, 'rgba(2, 132, 199, 0.92)');
    } else {
      grad.addColorStop(0, 'rgba(255, 106, 0, 0.92)');
      grad.addColorStop(1, 'rgba(234, 88, 12, 0.92)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(24, 14, 208, 36, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#03111f';
    ctx.font = '900 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.slice(0, 12).toUpperCase(), 128, 33);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sprite.scale.set(2.9, 0.72, 1);
    return sprite;
  }

  private mountCarModel(vis: CarVisual, modelId: string, paintHex: string, boostHex: string): void {
    vis.modelId = modelId;
    vis.paintHex = paintHex;
    vis.boostHex = boostHex;

    if (vis.modelRoot) {
      vis.modelOffset.remove(vis.modelRoot);
      vis.modelRoot = null;
      vis.wheelFront = null;
      vis.wheelBack = null;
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

    // Align tire bottom strictly to local y = -CAR_GROUND_R (flush on pitch!)
    vis.modelOffset.position.y = -PHYSICS.CAR_GROUND_R - entry.minY;

    const clone = entry.scene.clone(true);
    const paintColor = new THREE.Color(paintHex);
    const boostColor = new THREE.Color(boostHex);

    clone.traverse((child) => {
      if (child.name.includes('wheel_front')) vis.wheelFront = child;
      if (child.name.includes('wheel_back')) vis.wheelBack = child;

      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const applyMat = (orig: THREE.Material): THREE.Material => {
          const std = orig as THREE.MeshStandardMaterial;
          if (std.name.includes('CarPaint_Primary')) {
            // AAA Automotive Clearcoat Paint!
            return new THREE.MeshPhysicalMaterial({
              name: std.name,
              color: paintColor,
              metalness: 0.62,
              roughness: 0.18,
              clearcoat: 1.0,
              clearcoatRoughness: 0.08,
              flatShading: true,
            });
          }
          if (std.name.includes('CarGlass')) {
            return new THREE.MeshPhysicalMaterial({
              name: std.name,
              color: new THREE.Color('#091322'),
              metalness: 0.9,
              roughness: 0.06,
              clearcoat: 1.0,
            });
          }
          if (std.name.includes('CarThrusterGlow')) {
            const m = std.clone();
            m.color.copy(boostColor);
            m.emissive.copy(boostColor);
            m.emissiveIntensity = 2.6;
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
    // Turntable top surface is at y = 0.28; tires sit at local y = -CAR_GROUND_R * scale!
    const exactY = 0.28 + PHYSICS.CAR_GROUND_R * scale;

    if (!this.showcaseCarVisual) {
      this.showcaseCarVisual = this.createCarVisual('SHOWCASE', 'blue', cosmetics, false);
      this.showcaseCarVisual.flipRing.visible = false;
      this.showcaseCarVisual.root.position.set(0, exactY, 0);
      this.showcaseCarVisual.root.scale.setScalar(scale);
      this.showcaseGroup.add(this.showcaseCarVisual.root);
    } else if (
      this.showcaseCarVisual.modelId !== cosmetics.modelId ||
      this.showcaseCarVisual.paintHex !== cosmetics.paintHex ||
      this.showcaseCarVisual.boostHex !== cosmetics.boostColor
    ) {
      this.showcaseCarVisual.root.position.y = exactY;
      this.mountCarModel(this.showcaseCarVisual, cosmetics.modelId, cosmetics.paintHex, cosmetics.boostColor);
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
            ? '#ff3b30'
            : evt.team === 'blue'
            ? '#38bdf8'
            : '#ff8c00';
        const count = evt.shotType && evt.shotType !== 'normal' ? 34 : 16;
        this.spawnBurst(evt.x, evt.y, 0, col, count, 12 + (evt.power ?? 0.5) * 11);
        if (evt.shotType && evt.shotType !== 'normal') {
          this.spawnShockwave(evt.x, evt.y, 0, col, 5.2, 0.36);
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.48);
          this.crowdExcitement = Math.max(this.crowdExcitement, 0.55);
        } else {
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.16 * (evt.power ?? 0.5));
        }
      } else if (evt.type === 'flip_reset' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnShockwave(evt.x, evt.y, 0, '#00f5ff', 3.8, 0.34);
        this.spawnBurst(evt.x, evt.y, 0, '#00f5ff', 22, 10);
      } else if (evt.type === 'dodge' && evt.x !== undefined && evt.y !== undefined) {
        this.spawnBurst(evt.x, evt.y, 0, '#ffffff', 12, 7.5);
      } else if (evt.type === 'goal' && evt.x !== undefined && evt.y !== undefined) {
        const primary = evt.team === 'blue' ? '#00d4ff' : '#ff6a00';
        const secondary = evt.team === 'blue' ? '#a5f3fc' : '#fde047';
        this.spawnShockwave(evt.x, evt.y, 0, primary, 20.0, 0.9);
        this.spawnShockwave(evt.x, evt.y, 0, secondary, 13.5, 0.65);
        this.spawnBurst(evt.x, evt.y, 0, primary, 115, 26);
        this.spawnBurst(evt.x, evt.y, 0, secondary, 80, 21);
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
        p.x = x;
        p.y = y;
        p.z = z;
        const a = Math.random() * Math.PI * 2;
        const el = (Math.random() - 0.5) * 1.15;
        const sp = speed * (0.35 + Math.random() * 0.78);
        p.vx = Math.cos(a) * Math.cos(el) * sp;
        p.vy = Math.sin(a) * Math.cos(el) * sp;
        p.vz = Math.sin(el) * sp * 0.7;
        p.maxLife = 0.26 + Math.random() * 0.48;
        p.life = p.maxLife;
        p.size = 0.7 + Math.random() * 1.3;
        p.r = col.r;
        p.g = col.g;
        p.b = col.b;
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

  render(dt: number, state: MatchState | null, localPlayerId: string | null): void {
    this.clockSec += dt;
    this.updateStadiumAmbient(dt);
    this.updateParticles(dt);
    this.updateShockwaves(dt);

    if (this.mode === 'showcase') {
      this.showcaseAngle += dt * 0.45;
      if (this.showcaseCarVisual) {
        this.showcaseCarVisual.root.rotation.y = this.showcaseAngle;
        if (this.showcaseCarVisual.wheelFront) this.showcaseCarVisual.wheelFront.rotation.z -= dt * 3.2;
        if (this.showcaseCarVisual.wheelBack) this.showcaseCarVisual.wheelBack.rotation.z -= dt * 3.2;
      }
      this.camera.position.lerp(new THREE.Vector3(0.45, 2.35, 7.2), Math.min(1, dt * 5));
      this.camera.lookAt(0, 0.98, 0);
      this.updateJumbotron(0, 0, 'TURBO SWIPE ARENA');
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (!state) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    // Update Jumbotron
    const mins = Math.floor(Math.max(0, state.timeRemaining) / 60);
    const secs = Math.floor(Math.max(0, state.timeRemaining) % 60);
    const sub =
      state.mode === 'freeplay'
        ? 'FREEPLAY TRAINING'
        : state.isOvertime
        ? `OVERTIME +${mins}:${secs.toString().padStart(2, '0')}`
        : `${mins}:${secs.toString().padStart(2, '0')}`;
    this.updateJumbotron(state.scoreBlue, state.scoreOrange, sub);

    const goalPulse = state.phase === 'goal' ? 0.52 + Math.sin(this.clockSec * 22) * 0.22 : 0.26;
    this.blueGoalBarrierMat.opacity = state.lastScorerTeam === 'orange' ? goalPulse : 0.26;
    this.orangeGoalBarrierMat.opacity = state.lastScorerTeam === 'blue' ? goalPulse : 0.26;

    const activeIds = new Set<string>();
    let focusCar: CarState | null = null;

    for (const car of state.cars) {
      activeIds.add(car.id);
      if (car.id === localPlayerId) focusCar = car;

      let vis = this.carVisuals.get(car.id);
      if (!vis) {
        vis = this.createCarVisual(car.name, car.team, car.cosmetics, true);
        this.carVisuals.set(car.id, vis);
        this.scene.add(vis.root);
      } else {
        if (vis.modelId !== car.cosmetics.modelId || vis.paintHex !== car.cosmetics.paintHex) {
          this.mountCarModel(vis, car.cosmetics.modelId, car.cosmetics.paintHex, car.cosmetics.boostColor);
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

      // Exact wheel-to-surface alignment: root rotates by Z (car.angle), inner bodyPivot flips by X (facing + airRoll)!
      vis.root.position.set(car.x, car.y, 0);
      vis.root.rotation.set(0, 0, car.angle);
      const upsideFlip = car.facing < 0 ? Math.PI : 0;
      vis.bodyPivot.rotation.set(upsideFlip + car.airRollAngle, 0, 0);

      // Nameplate hovers smoothly above car in world space
      vis.nameSprite.position.set(car.x, car.y + 1.85, 0);

      // Spin wheels cleanly
      if (vis.wheelFront) vis.wheelFront.rotation.z = -car.wheelSpin;
      if (vis.wheelBack) vis.wheelBack.rotation.z = -car.wheelSpin;

      // Layered boost flames & glow
      const boosting = car.isBoosting && state.phase !== 'countdown';
      vis.flameOuterL.visible = boosting;
      vis.flameOuterR.visible = boosting;
      vis.flameCoreL.visible = boosting;
      vis.flameCoreR.visible = boosting;
      if (boosting) {
        const flicker = 0.85 + Math.random() * 0.6;
        vis.flameOuterL.scale.set(flicker, 0.95, 0.95);
        vis.flameOuterR.scale.set(flicker, 0.95, 0.95);
        vis.flameCoreL.scale.set(flicker * 0.9, 0.9, 0.9);
        vis.flameCoreR.scale.set(flicker * 0.9, 0.9, 0.9);
        vis.boostLight.intensity = 6.0;
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 6.5;
        this.spawnBoostParticle(car);
      } else {
        vis.boostLight.intensity = 0;
        if (vis.thrusterMat) vis.thrusterMat.emissiveIntensity = 2.0;
      }

      vis.flipRing.visible = !car.grounded && car.hasFlip;
      vis.sonicCone.visible = car.supersonic && state.phase === 'playing';
      if (vis.sonicCone.visible) {
        vis.sonicCone.rotation.x += dt * 16;
      }

      // Floor drop-shadow blob scaled by altitude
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
    // Gently sweep volumetric spotlights
    for (let i = 0; i < this.spotlights.length; i++) {
      const b = this.spotlights[i];
      const base = i < 2 ? -0.22 : 0.22;
      b.rotation.z = base + Math.sin(this.clockSec * (0.45 + i * 0.12) + i) * 0.14;
    }

    // Pulse floor boost pad rings
    for (let i = 0; i < this.boostPadRings.length; i++) {
      const s = 0.94 + Math.sin(this.clockSec * 4.0 + i) * 0.08;
      this.boostPadRings[i].scale.setScalar(s);
    }

    // Animate cheering stadium crowd lights (bounces wildly on goals!)
    this.crowdExcitement = Math.max(0, this.crowdExcitement - dt * 0.35);
    const bounceAmp = 0.14 + this.crowdExcitement * 0.65;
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
        ? '#ff3b30'
        : ball.lastTouchTeam === 'blue'
        ? '#00d4ff'
        : ball.lastTouchTeam === 'orange'
        ? '#ff6a00'
        : '#7dd3fc';

    if (this.ballCoreMat) {
      this.ballCoreMat.emissive.set(accentHex);
      this.ballCoreMat.emissiveIntensity = 3.2 + ball.hitFlash * 5.0;
    }
    this.ballLight.color.set(accentHex);
    this.ballLight.intensity = 4.2 + ball.hitFlash * 5.5;
    (this.ballHalo.material as THREE.SpriteMaterial).color.set(accentHex);
    (this.ballHalo.material as THREE.SpriteMaterial).opacity = 0.36 + ball.hitFlash * 0.35;

    const bAlt = Math.max(0.28, 1.0 - ball.y / 21.0);
    this.ballShadow.position.set(ball.x, 0.035, 0);
    this.ballShadow.scale.setScalar(bAlt);
    (this.ballShadow.material as THREE.MeshBasicMaterial).opacity = bAlt * 0.72;

    // Update tapered 3D plasma ribbon trail!
    this.ballTrailPts.unshift(new THREE.Vector3(ball.x, ball.y, 0));
    if (this.ballTrailPts.length > TRAIL_SEGMENTS) this.ballTrailPts.pop();

    const posAttr = this.ballTrailGeo.getAttribute('position') as THREE.BufferAttribute;
    const speedNorm = Math.min(1, Math.hypot(ball.vx, ball.vy) / 26.0);
    const maxWidth = 0.45 + speedNorm * 0.75;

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
    this.ballTrailMat.opacity = 0.25 + speedNorm * 0.48;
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
