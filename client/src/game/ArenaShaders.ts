import * as THREE from 'three';

/**
 * #1: Bakes a one-time custom Synthwave Neon Stadium PMREM environment cubemap.
 * Replaces generic white RoomEnvironment with vivid overhead cyan/orange light banks,
 * magenta synthwave arch strips, and a dark turf floor — 0 ms per-frame cost!
 */
export function createNeonStadiumPMREM(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#090720');

  // Deep violet/indigo stadium roof dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(28, 16, 12),
    new THREE.MeshBasicMaterial({ color: '#110d30', side: THREE.BackSide })
  );
  envScene.add(dome);

  // Dark turf floor so lower car panels pick up grounded contrast
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 44),
    new THREE.MeshBasicMaterial({ color: '#070b1a' })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -4;
  envScene.add(floor);

  // Overhead crisp white-cyan stadium light strips (create sleek automotive reflection bands!)
  const overheadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#e0f4ff').multiplyScalar(2.6) });
  for (const x of [-9, -3, 3, 9]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.25, 22), overheadMat);
    strip.position.set(x, 12.5, 0);
    envScene.add(strip);
  }

  // Left Cyan Team Light Bank
  const cyanMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#00f0ff').multiplyScalar(3.2) });
  const leftBank = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.0, 20), cyanMat);
  leftBank.position.set(-16, 5.0, 0);
  envScene.add(leftBank);

  // Right Orange Team Light Bank
  const orangeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a00').multiplyScalar(3.2) });
  const rightBank = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.0, 20), orangeMat);
  rightBank.position.set(16, 5.0, 0);
  envScene.add(rightBank);

  // Back Synthwave Magenta Horizon Ribbon
  const magentaMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a9d').multiplyScalar(2.4) });
  const backStrip = new THREE.Mesh(new THREE.BoxGeometry(28, 2.2, 0.4), magentaMat);
  backStrip.position.set(0, 4.0, -16);
  envScene.add(backStrip);

  // Soft front fill card so front grilles & camera-facing side wraps sparkle cleanly
  const frontFill = new THREE.Mesh(
    new THREE.BoxGeometry(22, 4.0, 0.4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#dbeafe').multiplyScalar(1.35) })
  );
  frontFill.position.set(0, 6.5, 16);
  envScene.add(frontFill);

  const envTex = pmrem.fromScene(envScene, 0.036).texture;
  pmrem.dispose();
  return envTex;
}

/**
 * #16: Ball-reactive procedural Holographic Hex Cage shader for walls, corners & ceiling.
 * Brightens dynamically around uBallPos (just like Rocket League's iconic arena barrier!).
 */
export function createHexCageMaterial(
  baseHex: string,
  accentHex: string,
  opacity = 0.88,
  sharedUniforms?: {
    uTime: { value: number };
    uBallPos: { value: THREE.Vector3 };
    uBallColor: { value: THREE.Color };
  }
): THREE.ShaderMaterial {
  const uniforms = {
    uTime: sharedUniforms ? sharedUniforms.uTime : { value: 0 },
    uBallPos: sharedUniforms ? sharedUniforms.uBallPos : { value: new THREE.Vector3(0, 6, 0) },
    uBallColor: sharedUniforms ? sharedUniforms.uBallColor : { value: new THREE.Color('#00f0ff') },
    uBaseColor: { value: new THREE.Color(baseHex) },
    uAccentColor: { value: new THREE.Color(accentHex) },
    uOpacity: { value: opacity },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    transparent: opacity < 0.99,
    side: THREE.DoubleSide,
    depthWrite: opacity >= 0.99,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uBallPos;
      uniform vec3 uBallColor;
      uniform vec3 uBaseColor;
      uniform vec3 uAccentColor;
      uniform float uOpacity;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      // Fast analytic 2D hexagonal grid edge distance
      float hexDist(vec2 p) {
        p = abs(p);
        float c = dot(p, normalize(vec2(1.0, 1.73205)));
        return max(c, p.x);
      }

      float hexEdge(vec2 uv) {
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(uv, r) - h;
        vec2 b = mod(uv - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        float d = 0.5 - hexDist(gv);
        return smoothstep(0.065, 0.015, d);
      }

      void main() {
        // Tri-planar projection along arena surface
        vec3 an = abs(vWorldNormal);
        vec2 uv = an.x > 0.6
          ? vWorldPos.zy
          : (an.y > 0.6 ? vWorldPos.xz : vWorldPos.xy);

        float hex = hexEdge(uv * 0.55);

        // Proximity pulse from the ball!
        float distBall = length(vWorldPos - uBallPos);
        float proximity = exp(-distBall * 0.16);
        float wave = 0.5 + 0.5 * sin(distBall * 1.4 - uTime * 6.0);
        float reactive = proximity * (0.65 + 0.35 * wave);

        // Subtle scrolling ambient scanline
        float scan = 0.5 + 0.5 * sin(vWorldPos.x * 0.25 + vWorldPos.y * 0.35 - uTime * 1.6);

        vec3 col = uBaseColor * (0.78 + 0.18 * scan);
        col += uAccentColor * hex * (0.28 + 0.12 * scan);
        col += uBallColor * hex * reactive * 2.1;
        col += uBallColor * proximity * 0.32;

        float alpha = clamp(uOpacity + hex * reactive * 0.45, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * #18: Rippling Honeycomb Energy-Field Goal Net shader.
 * Radiates a bright shock-ripple outward from uImpactPos when a goal is scored!
 */
export function createGoalFieldMaterial(colorHex: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uImpactPos: { value: new THREE.Vector3(0, 7, 0) },
      uImpactAge: { value: 10.0 }, // seconds since last goal impact
    },
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uImpactPos;
      uniform float uImpactAge;

      varying vec3 vWorldPos;
      varying vec2 vUv;

      float hexEdge(vec2 uv) {
        vec2 r = vec2(1.0, 1.73205);
        vec2 h = r * 0.5;
        vec2 a = mod(uv, r) - h;
        vec2 b = mod(uv - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        vec2 p = abs(gv);
        float d = 0.5 - max(dot(p, normalize(vec2(1.0, 1.73205))), p.x);
        return smoothstep(0.08, 0.02, d);
      }

      void main() {
        float hex = hexEdge(vWorldPos.zy * 0.85 + vec2(0.0, uTime * 0.12));
        float edgeGlow = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x)
                       * smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float frameBorder = 1.0 - edgeGlow;

        // Expanding ripple wave on goal impact!
        float d = length(vWorldPos - uImpactPos);
        float rippleRadius = uImpactAge * 14.0;
        float rippleBand = exp(-abs(d - rippleRadius) * 1.1) * exp(-uImpactAge * 1.6);
        float impactFlash = exp(-uImpactAge * 3.5);

        float scan = 0.5 + 0.5 * sin(vWorldPos.y * 2.2 - uTime * 4.0);
        float intensity = 0.18 + hex * (0.48 + 0.18 * scan) + frameBorder * 0.42 + rippleBand * 2.6 + impactFlash * 0.9;

        vec3 col = uColor * intensity + vec3(1.0) * (rippleBand * 0.85 + impactFlash * 0.35);
        float alpha = clamp(0.16 + hex * 0.42 + frameBorder * 0.35 + rippleBand * 0.75 + impactFlash * 0.4, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * #12: Volumetric scrolling-noise plasma Boost Plume shader (white-hot Mach core -> neon plasma tail).
 */
export function createBoostPlumeMaterial(colorHex: string, sharedTime: { value: number }): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: sharedTime,
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: 1.0 },
    },
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        // vUv.y = 1 near thruster nozzle, 0 at exhaust tip
        float along = vUv.y;
        float mach = 0.5 + 0.5 * sin(along * 22.0 + uTime * 38.0);
        float flicker = 0.78 + 0.22 * sin(vUv.x * 18.84 + uTime * 28.0);
        float rimSoft = pow(abs(dot(vNormalView, vViewDir)), 0.55);

        // White-hot core near nozzle tapering into vivid plasma color
        float hotCore = smoothstep(0.45, 0.96, along) * (0.7 + 0.3 * mach);
        vec3 col = mix(uColor * 1.45, vec3(1.0, 0.98, 0.95) * 1.9, hotCore);
        float alpha = smoothstep(0.0, 0.35, along) * smoothstep(1.0, 0.88, along) * rimSoft * flicker * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,
  });
}

/**
 * #17: Matching 1024x512 roughness map for the arena pitch:
 * Matte mowed cyber-turf (~0.72) vs. glossy wet-glass center #67 emblem, court lines & penalty boxes (~0.14)!
 */
export function createPitchRoughnessTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  // Base satin-matte turf (rgb 185 = ~0.72 roughness)
  ctx.fillStyle = 'rgb(185,185,185)';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle mowed stripe sheen variation
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgb(168,168,168)' : 'rgb(202,202,202)';
    ctx.fillRect(i * 64, 0, 64, 512);
  }

  // Glossy neon grid lines
  ctx.strokeStyle = 'rgb(75,75,75)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }

  // Wet-glass specular sideline strips, penalty boxes & center circle!
  ctx.fillStyle = 'rgb(34,34,34)';
  ctx.fillRect(0, 12, 1024, 12);
  ctx.fillRect(0, 488, 1024, 12);

  ctx.strokeStyle = 'rgb(38,38,38)';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 106, 150, 300);
  ctx.strokeRect(864, 106, 150, 300);

  // Mirror-gloss midfield #67 glass medallion!
  ctx.fillStyle = 'rgb(44,44,44)';
  ctx.beginPath();
  ctx.arc(512, 256, 102, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgb(24,24,24)';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(512, 16); ctx.lineTo(512, 496); ctx.stroke();
  ctx.beginPath(); ctx.arc(512, 256, 98, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(512, 256, 76, 0, Math.PI * 2); ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * #5: Brushed radial metallic turntable albedo + roughness textures for the Garage showcase.
 */
export function createTurntableTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const rc = document.createElement('canvas');
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
  grad.addColorStop(0.0, '#1f234c');
  grad.addColorStop(0.58, '#121432');
  grad.addColorStop(0.88, '#0b0d24');
  grad.addColorStop(1.0, '#1b1d45');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  rctx.fillStyle = 'rgb(74,74,74)';
  rctx.fillRect(0, 0, 512, 512);

  // Brushed radial aluminum rings + telemetry ticks
  for (let r = 24; r < 248; r += 5) {
    ctx.strokeStyle = r % 20 === 0 ? 'rgba(125,211,252,0.14)' : 'rgba(255,255,255,0.035)';
    ctx.lineWidth = r % 20 === 0 ? 1.8 : 1;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();

    rctx.strokeStyle = r % 10 === 0 ? 'rgb(42,42,42)' : 'rgb(96,96,96)';
    rctx.lineWidth = 1.5;
    rctx.beginPath();
    rctx.arc(256, 256, r, 0, Math.PI * 2);
    rctx.stroke();
  }

  // Subtle radial spoke degree ticks
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
  ctx.lineWidth = 2;
  for (let a = 0; a < 36; a++) {
    const ang = (a / 36) * Math.PI * 2;
    const r0 = a % 3 === 0 ? 206 : 220;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(ang) * r0, 256 + Math.sin(ang) * r0);
    ctx.lineTo(256 + Math.cos(ang) * 238, 256 + Math.sin(ang) * 238);
    ctx.stroke();
  }

  // Subtle #67 center watermark under the car
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.font = '900 96px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('67', 256, 260);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 8;

  return { map, roughnessMap };
}

/**
 * #15: Lightweight screen-edge radial supersonic speed-lines shader (zero DOM overhead!).
 */
export function createSpeedLinesMaterial(sharedTime: { value: number }): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: sharedTime,
      uIntensity: { value: 0.0 },
      uColor: { value: new THREE.Color('#38bdf8') },
    },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColor;
      varying vec2 vUv;

      float hash(float n) { return fract(sin(n) * 43758.5453123); }

      void main() {
        if (uIntensity < 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float dist = length(p);
        float angle = atan(p.y, p.x);

        float sector = floor((angle + 3.14159265) * 26.0);
        float rnd = hash(sector);
        float streak = smoothstep(0.52, 0.96, sin(angle * 26.0 + rnd * 6.28));
        float pulse = smoothstep(0.35, 0.98, fract(rnd + uTime * (3.2 + rnd * 2.8)));

        float edgeMask = smoothstep(0.62, 1.18, dist);
        float alpha = edgeMask * streak * pulse * uIntensity * 0.55;
        vec3 col = mix(uColor, vec3(1.0), edgeMask * 0.45);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
