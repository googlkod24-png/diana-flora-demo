import * as THREE from 'three';
import {
  createStudioEnvMap,
  createTagFrontTexture,
  createTagBackTexture,
  PETAL_LEGENDS,
} from './textures.js';
import {
  createSculptedRosePetalGeometry,
  createHeroSepalGeometry,
  createFlowerBlossomGeometry,
  createFlowerCoreGeometry,
  createBotanicalLeafGeometry,
  createBoutiqueTagShape,
  createNormalizedPlateGeometry,
} from './geometries.js';

/**
 * DianaFloraScene — Real-time Awwwards 3D WebGL Engine (Blooming Couture Rose Edition):
 * 1. Hero Grand Sculpted 3D Blooming Peony/Rose (38 individually articulated petals across 5 concentric rings,
 *    golden-pearl stamen crown, emerald sepals — blooms open smoothly on load, opens wider on hover, ripples on click!)
 * 2. World-Spanning Rolling 3D Floral Garland / Wreath (sculpted 5-petal blossoms, pearl cores, eucalyptus leaves & vine stem)
 * 3. Finale Interactive Spring-Pendulum 3D Hanging Boutique VIP UDS Tag (drag/flick to spin 360°)
 */
export class DianaFloraScene {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.onPetalClick = callbacks.onPetalClick || (() => {});
    this.onTagInteract = callbacks.onTagInteract || (() => {});

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.isMobile = this.width <= 920;
    const hwCores = navigator.hardwareConcurrency || 4;
    const devMem = navigator.deviceMemory || 4;
    this.isLowPower = this.isMobile || hwCores <= 4 || devMem <= 4;
    this._canvasCleared = false;
    this.scrollProgress = 0;
    this.scrollVelocity = 0;
    this.worldSpan = 56;

    this.introStarted = false;
    this.introTime = 0;

    this.mouseNdc = new THREE.Vector2(99, 99);
    this.smoothMouse = new THREE.Vector2(0, 0);
    this.pointerActive = false;
    this.raycaster = new THREE.Raycaster();

    // Bloom interactive state
    this.hoverBloom = 0;
    this.clickWaveTime = 99;
    this.clickLegendIdx = 0;

    // Hanging VIP Tag spring physics
    this.tagWorldX = this.worldSpan + 2.55;
    this.tagDragging = false;
    this.tagSwingX = 0.24;
    this.tagSwingVelX = 0;
    this.tagSwingZ = 0;
    this.tagSwingVelZ = 0;
    this.tagSpinY = -0.18;
    this.tagSpinVelY = 0;
    this.tagPrevScroll = 0;
    this.lastDragClient = { x: 0, y: 0 };

    this._dummy = new THREE.Object3D();
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._v3 = new THREE.Vector3();
    this._normal = new THREE.Vector3();
    this._binormal = new THREE.Vector3();
    this._refUp = new THREE.Vector3(0, 1, 0);
    this._zAxis = new THREE.Vector3(0, 0, 1);
    this._q1 = new THREE.Quaternion();
    this._q2 = new THREE.Quaternion();
    this._q3 = new THREE.Quaternion();

    this._initRenderer();
    this._initLights();
    this._buildHeroBloomingFlower();
    this._buildRollingFloralGarlands();
    this._buildFinaleBoutiqueTag();
    this._applyResponsiveLayout();
    this._bindEvents();
  }

  /**
   * Adapts 3D camera distance, Hero flower framing, and Finale VIP Tag placement
   * so narrow portrait phones frame both 3D centerpieces cleanly without clipping or text clash.
   */
  _applyResponsiveLayout() {
    this.isMobile = this.width <= 920;
    const camZ = this.isMobile ? 12.6 : 10.6;
    this.camera.position.z = camZ;

    // On mobile phones, bloom the 3D flower high in the dedicated top viewport stage!
    if (this.heroGroup) {
      this.heroGroup.position.set(0, this.isMobile ? 2.15 : 0.42, this.isMobile ? -0.45 : -0.35);
    }

    // Center the Finale 3D VIP UDS Tag horizontally on portrait phones so it is never off-screen!
    if (this.tagPivot) {
      const halfH = camZ * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
      this.tagWorldX = this.isMobile ? this.worldSpan : this.worldSpan + 2.55;
      this.tagPivot.position.set(this.tagWorldX, halfH + (this.isMobile ? 0.55 : 0.2), 0.2);
      this.tagPivot.scale.setScalar(this.isMobile ? 0.78 : 1.0);
      this.tagSpinGroup.position.y = -(this.isMobile ? halfH + 1.95 : this.tagHangLen);
      if (this.tagLight) {
        this.tagLight.position.set(this.tagWorldX - 2.2, 4.2, 6.8);
        this.tagLight.target.position.set(this.tagWorldX, this.isMobile ? -1.4 : -0.15, 0);
      }
      if (this.tagRimLight) {
        this.tagRimLight.position.set(this.tagWorldX - 2.4, -2.4, 2.2);
      }
    }
  }

  _initRenderer() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, this.width / this.height, 0.1, 140);
    this.camera.position.set(0, 0, 10.6);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: true,
      powerPreference: this.isMobile ? 'default' : 'high-performance',
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(this.isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;

    this.envMap = createStudioEnvMap(this.renderer);
    this.scene.environment = this.envMap;
  }

  _initLights() {
    this.ambientLight = new THREE.AmbientLight(0xfff5fa, 0.58);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xffffff, 2.65);
    this.keyLight.position.set(4, 7, 8);
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    this.rimLight = new THREE.DirectionalLight(0xffd0e8, 2.25);
    this.rimLight.position.set(-6, 5, 5);
    this.scene.add(this.rimLight);
    this.scene.add(this.rimLight.target);

    this.roseGlow = new THREE.PointLight(0xff52a8, 7.2, 18, 1.4);
    this.roseGlow.position.set(0, -1.8, 1.4);
    this.scene.add(this.roseGlow);

    // Warm inner luminescence radiating from the golden-pearl heart of the Hero flower
    this.flowerHeartLight = new THREE.PointLight(0xff94c8, 10.0, 5.5, 1.4);
    this.flowerHeartLight.position.set(0, 0.15, 0.85);
    this.scene.add(this.flowerHeartLight);

    this.tagLight = new THREE.SpotLight(0xfff5fa, 5.6, 16, Math.PI / 3.5, 0.9, 1.3);
    this.tagLight.position.set(this.tagWorldX - 2.6, 4.2, 6.8);
    this.scene.add(this.tagLight);
    this.scene.add(this.tagLight.target);
    this.tagLight.target.position.set(this.tagWorldX, -0.15, 0);

    this.tagRimLight = new THREE.PointLight(0xff4da6, 8, 11, 1.5);
    this.tagRimLight.position.set(this.tagWorldX - 3.0, -2.4, 2.2);
    this.scene.add(this.tagRimLight);
  }

  /**
   * Grand Sculpted 3D Blooming Couture Peony / Rose Centerpiece:
   * - 5 concentric phyllotaxis rings (38 sculpted silk-velvet petals from deep berry heart to pearl-blush outer petals)
   * - Golden-pearl stamen crown glowing at the center
   * - 6 emerald-sage botanical sepals cradling the back of the bloom
   */
  _buildHeroBloomingFlower() {
    this.heroGroup = new THREE.Group();
    this.heroGroup.position.set(0, 0.42, -0.35);
    this.scene.add(this.heroGroup);

    this.chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfff3f8,
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.3,
    });

    // Botanical material for stem, calyx bulb, and leaves
    const stemMat = new THREE.MeshPhysicalMaterial({
      color: 0x2f5946,
      roughness: 0.38,
      metalness: 0.1,
      clearcoat: 0.38,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1.05,
    });
    const leafMat = new THREE.MeshPhysicalMaterial({
      color: 0x45745f,
      roughness: 0.34,
      metalness: 0.12,
      clearcoat: 0.42,
      clearcoatRoughness: 0.28,
      side: THREE.DoubleSide,
      envMapIntensity: 1.1,
    });

    // Graceful curved 3D stem / sprout growing up from the bottom into the flower base
    this.heroStemGroup = new THREE.Group();
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -0.05, -0.18),   // attaches directly under the calyx bulb
      new THREE.Vector3(-0.08, -0.95, -0.26),
      new THREE.Vector3(0.14, -1.95, -0.18),
      new THREE.Vector3(-0.04, -3.05, -0.24),
      new THREE.Vector3(0.06, -4.35, -0.32),  // extends cleanly off bottom edge
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 56, 0.058, 12, false);
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    this.heroStemGroup.add(stemMesh);

    // Sculpted botanical receptacle (green bulb cradling the base of the petals)
    const calyxBulbGeo = new THREE.SphereGeometry(0.28, 22, 16);
    calyxBulbGeo.scale(1.05, 1.32, 1.05);
    const calyxBulb = new THREE.Mesh(calyxBulbGeo, stemMat);
    calyxBulb.position.set(0, -0.02, -0.16);
    calyxBulb.rotation.x = -0.26;
    this.heroStemGroup.add(calyxBulb);

    // Sculpted leaves sprouting naturally along the stem
    const stemLeafGeo = createBotanicalLeafGeometry();
    const leafAttachments = [
      { t: 0.28, side: -1, scale: 2.05, yaw: 0.45, pitch: 0.72, roll: 1.05 },
      { t: 0.48, side: 1,  scale: 2.25, yaw: -0.35, pitch: 0.64, roll: -1.12 },
      { t: 0.68, side: -1, scale: 1.75, yaw: 0.25, pitch: 0.58, roll: 0.96 },
    ];
    leafAttachments.forEach((cfg) => {
      const pt = stemCurve.getPointAt(cfg.t);
      const leafHolder = new THREE.Group();
      leafHolder.position.copy(pt);
      leafHolder.rotation.set(cfg.pitch, cfg.yaw, cfg.roll);

      // Tiny petiole stalk connecting stem to leaf blade
      const petiole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.024, 0.22, 8), stemMat);
      petiole.position.y = 0.08;
      leafHolder.add(petiole);

      const blade = new THREE.Mesh(stemLeafGeo, leafMat);
      blade.position.y = 0.14;
      blade.scale.setScalar(cfg.scale);
      leafHolder.add(blade);
      this.heroStemGroup.add(leafHolder);
    });

    // Small curling secondary sprout shoot with a tiny rose bud on the right side
    const sproutCurve = new THREE.CatmullRomCurve3([
      stemCurve.getPointAt(0.44),
      new THREE.Vector3(0.48, -1.32, -0.05),
      new THREE.Vector3(0.76, -0.82, 0.08),
    ]);
    const sproutGeo = new THREE.TubeGeometry(sproutCurve, 22, 0.026, 8, false);
    this.heroStemGroup.add(new THREE.Mesh(sproutGeo, stemMat));

    const miniBudMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6458d,
      roughness: 0.34,
      clearcoat: 0.38,
      sheen: 0.85,
      sheenColor: new THREE.Color(0xffb8d9),
    });
    const miniBud = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), miniBudMat);
    miniBud.scale.set(0.88, 1.32, 0.88);
    miniBud.position.set(0.76, -0.78, 0.09);
    miniBud.rotation.z = -0.35;
    this.heroStemGroup.add(miniBud);

    this.heroGroup.add(this.heroStemGroup);

    // Flower head pivot mounted cleanly atop the calyx bulb, angled UPWARD (not flat toward the camera!)
    this.flowerPivot = new THREE.Group();
    this.flowerPivot.position.set(0, 0.14, -0.10);
    this.heroGroup.add(this.flowerPivot);

    this.flowerHead = new THREE.Group();
    this.flowerPivot.add(this.flowerHead);

    // 1. Glowing Champagne-Gold Pearl Stamen Crown at center
    const coreGroup = new THREE.Group();
    const pearlCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffe8c2,
      emissive: 0x8a3a58,
      emissiveIntensity: 0.42,
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 0.95,
      envMapIntensity: 1.8,
    });

    const centerBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 22), pearlCoreMat);
    centerBulb.scale.set(1, 1, 0.78);
    coreGroup.add(centerBulb);

    // Delicate ring of 18 golden-pearl stamen buds around the heart
    const stamenBudGeo = new THREE.SphereGeometry(0.048, 12, 10);
    const filamentGeo = new THREE.CylinderGeometry(0.008, 0.012, 0.34, 8);
    const filamentMat = new THREE.MeshStandardMaterial({ color: 0xf6c98e, metalness: 0.55, roughness: 0.3 });

    const petalSegs = this.isMobile ? 10 : 22;
    const stamenCount = this.isMobile ? 10 : 18;
    for (let i = 0; i < stamenCount; i++) {
      const a = (i / stamenCount) * Math.PI * 2;
      const rad = 0.20 + (i % 2) * 0.09;
      const sGroup = new THREE.Group();
      sGroup.rotation.z = a;
      sGroup.rotation.x = 0.36 + (i % 2) * 0.18;

      const fil = new THREE.Mesh(filamentGeo, filamentMat);
      fil.position.y = 0.17;
      const bud = new THREE.Mesh(stamenBudGeo, pearlCoreMat);
      bud.position.y = 0.34;
      sGroup.add(fil);
      sGroup.add(bud);
      sGroup.position.set(Math.cos(a) * rad * 0.35, Math.sin(a) * rad * 0.35, 0.08);
      coreGroup.add(sGroup);
    }
    this.flowerHead.add(coreGroup);
    this.flowerCoreGroup = coreGroup;

    // 2. Five Concentric Rings of Sculpted Velvet-Silk Petals (38 petals total)
    const ringConfigs = [
      // Inner tight heart ring
      {
        count: 5, radius: 0.14, zOffset: 0.14,
        w: 0.44, len: 0.78, cup: 0.26, ruffle: 0.03,
        closedTilt: 1.32, openTilt: 0.88, hoverExtra: 0.22,
        color: 0xc21e66, sheen: 0xff94c4, emissive: 0x3b041c,
      },
      // Inner-mid lush cup ring
      {
        count: 7, radius: 0.22, zOffset: 0.08,
        w: 0.62, len: 1.06, cup: 0.28, ruffle: 0.042,
        closedTilt: 1.24, openTilt: 0.66, hoverExtra: 0.22,
        color: 0xdf3b84, sheen: 0xffb3d6, emissive: 0x2d0316,
      },
      // Middle volumetric peony ring
      {
        count: 8, radius: 0.30, zOffset: 0.0,
        w: 0.78, len: 1.34, cup: 0.26, ruffle: 0.052,
        closedTilt: 1.14, openTilt: 0.44, hoverExtra: 0.20,
        color: 0xf266a3, sheen: 0xffd0e6, emissive: 0x220210,
      },
      // Outer-mid soft blush ring
      {
        count: 9, radius: 0.38, zOffset: -0.10,
        w: 0.90, len: 1.56, cup: 0.24, ruffle: 0.06,
        closedTilt: 1.02, openTilt: 0.24, hoverExtra: 0.18,
        color: 0xff9cc6, sheen: 0xffe6f2, emissive: 0x16020b,
      },
      // Outermost sculptural pearl-blush guard petals
      {
        count: 9, radius: 0.45, zOffset: -0.22,
        w: 0.98, len: 1.72, cup: 0.21, ruffle: 0.065,
        closedTilt: 0.88, openTilt: 0.06, hoverExtra: 0.16,
        color: 0xffd4e7, sheen: 0xffffff, emissive: 0x120309,
      },
    ];

    this.heroPetals = [];
    this.petalHitMeshes = [];
    let globalIdx = 0;

    ringConfigs.forEach((cfg, ringIdx) => {
      const petalGeo = createSculptedRosePetalGeometry(cfg.w, cfg.len, cfg.cup, cfg.ruffle, petalSegs);
      const petalMat = this.isMobile
        ? new THREE.MeshStandardMaterial({
            color: cfg.color,
            emissive: cfg.emissive,
            emissiveIntensity: 0.42,
            roughness: 0.38,
            metalness: 0.06,
            side: THREE.DoubleSide,
            envMapIntensity: 0.95,
          })
        : new THREE.MeshPhysicalMaterial({
            color: cfg.color,
            emissive: cfg.emissive,
            emissiveIntensity: 0.45,
            roughness: 0.33,
            metalness: 0.04,
            clearcoat: 0.32,
            clearcoatRoughness: 0.28,
            sheen: 0.9,
            sheenColor: new THREE.Color(cfg.sheen),
            sheenRoughness: 0.45,
            side: THREE.DoubleSide,
            envMapIntensity: 1.15,
          });

      const phaseShift = ringIdx * 0.618 * Math.PI;
      for (let i = 0; i < cfg.count; i++) {
        const azimuth = (i / cfg.count) * Math.PI * 2 + phaseShift;

        // Azimuth wrapper rotates around Z; inner hinge tilts around X to bloom open & closed!
        const arm = new THREE.Group();
        arm.rotation.z = azimuth;
        arm.position.set(Math.cos(azimuth) * cfg.radius * 0.15, Math.sin(azimuth) * cfg.radius * 0.15, cfg.zOffset);

        const hinge = new THREE.Group();
        hinge.position.y = cfg.radius * 0.38;
        hinge.rotation.x = cfg.closedTilt;

        const mesh = new THREE.Mesh(petalGeo, petalMat);
        mesh.userData = { petalIndex: globalIdx, ringIdx };
        hinge.add(mesh);
        arm.add(hinge);
        this.flowerHead.add(arm);

        this.petalHitMeshes.push(mesh);
        this.heroPetals.push({
          hinge,
          ringIdx,
          closedTilt: cfg.closedTilt,
          openTilt: cfg.openTilt,
          hoverExtra: cfg.hoverExtra,
          currentTilt: cfg.closedTilt,
          phase: globalIdx * 0.41,
        });
        globalIdx++;
      }
    });

    // 3. Six Sculpted Botanical Sepals behind the flower
    const sepalGeo = createHeroSepalGeometry(this.isMobile ? 8 : 16, this.isMobile ? 7 : 14);
    const sepalMat = new THREE.MeshPhysicalMaterial({
      color: 0x3f6657,
      roughness: 0.36,
      metalness: 0.14,
      clearcoat: 0.42,
      side: THREE.DoubleSide,
      envMapIntensity: 1.1,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      const arm = new THREE.Group();
      arm.rotation.z = a;
      arm.position.z = -0.34;
      const sep = new THREE.Mesh(sepalGeo, sepalMat);
      sep.position.y = 0.28;
      sep.rotation.x = -0.14;
      arm.add(sep);
      this.flowerHead.add(arm);
    }
  }

  /**
   * Rolling 3D Floral Garland / Wreath ("цветочки, венок перекатывается")
   */
  _buildRollingFloralGarlands() {
    this.garlands = [];
    // Skip heavy world-spanning 3D instanced garlands on mobile so any phone stays silky-smooth!
    if (this.isMobile) return;

    const blossomGeo = createFlowerBlossomGeometry(this.isLowPower ? 8 : 14, this.isLowPower ? 6 : 12);
    const coreGeo = createFlowerCoreGeometry();
    const leafGeo = createBotanicalLeafGeometry(this.isLowPower ? 8 : 14, this.isLowPower ? 6 : 10);

    const blossomMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.08,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
      sheen: 0.65,
      sheenColor: new THREE.Color(0xffb8d9),
      sheenRoughness: 0.45,
      envMapIntensity: 1.15,
    });

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffe4b8,
      emissive: 0x5c2638,
      emissiveIntensity: 0.35,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.9,
      envMapIntensity: 1.6,
    });

    const leafMat = new THREE.MeshPhysicalMaterial({
      color: 0x5b8272,
      metalness: 0.16,
      roughness: 0.32,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.1,
    });

    const vineMat = new THREE.MeshPhysicalMaterial({
      color: 0x2c473d,
      metalness: 0.35,
      roughness: 0.32,
      clearcoat: 0.6,
      envMapIntensity: 1.3,
    });

    const flowerPalette = [
      new THREE.Color(0xf46aa6),
      new THREE.Color(0xffb8d6),
      new THREE.Color(0xd92b76),
      new THREE.Color(0xfaf0f4),
      new THREE.Color(0xff85bd),
    ];

    this.garlandCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-8.4, -3.2, -1.4),
        new THREE.Vector3(-2.5, -2.5, 2.0),
        new THREE.Vector3(4.6, 1.9, 1.5),
        new THREE.Vector3(12.2, 3.0, -0.3),
        new THREE.Vector3(20.5, -2.3, 1.7),
        new THREE.Vector3(29.0, 3.3, 0.8),
        new THREE.Vector3(38.0, 3.8, -0.5),
        new THREE.Vector3(46.2, 4.9, -2.0),
        new THREE.Vector3(51.8, 7.2, -3.4),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(8.2, -5.6, -3.0),
        new THREE.Vector3(16.0, 2.8, -2.3),
        new THREE.Vector3(25.2, 3.7, -2.7),
        new THREE.Vector3(34.5, -3.4, -2.0),
        new THREE.Vector3(44.5, -4.5, -2.5),
        new THREE.Vector3(50.8, -7.8, -3.5),
      ]),
    ];

    this.garlands = [];
    const tmpColor = new THREE.Color();

    this.garlandCurves.forEach((curve, gIdx) => {
      const vineGeo = new THREE.TubeGeometry(curve, 220, gIdx === 0 ? 0.036 : 0.028, 10, false);
      const vineMesh = new THREE.Mesh(vineGeo, vineMat);
      this.scene.add(vineMesh);

      const len = curve.getLength();
      const flowerCount = Math.floor(len / 0.72);
      const leafCount = flowerCount * 2;

      const flowersMesh = new THREE.InstancedMesh(blossomGeo, blossomMat, flowerCount);
      const coresMesh = new THREE.InstancedMesh(coreGeo, coreMat, flowerCount);
      const leavesMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);

      flowersMesh.frustumCulled = false;
      coresMesh.frustumCulled = false;
      leavesMesh.frustumCulled = false;

      const flowerMeta = [];
      const tmpNormal = new THREE.Vector3();
      const tmpBinormal = new THREE.Vector3();
      for (let i = 0; i < flowerCount; i++) {
        const u = i / Math.max(1, flowerCount - 1);
        const point = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u).normalize();
        tmpNormal.crossVectors(tangent, this._refUp);
        if (tmpNormal.lengthSq() < 0.001) tmpNormal.set(1, 0, 0);
        tmpNormal.normalize();
        tmpBinormal.crossVectors(tangent, tmpNormal).normalize();

        tmpColor.copy(flowerPalette[(i + gIdx * 2) % flowerPalette.length]);
        flowersMesh.setColorAt(i, tmpColor);
        flowerMeta.push({
          u,
          point,
          normal: tmpNormal.clone(),
          binormal: tmpBinormal.clone(),
          radialPhase: i * 1.618 * Math.PI,
          orbitRadius: (gIdx === 0 ? 0.16 : 0.13) + (i % 3) * 0.045,
          scale: (gIdx === 0 ? 0.88 : 0.74) + (i % 4) * 0.11,
          spinOffset: i * 0.9,
        });
      }
      if (flowersMesh.instanceColor) flowersMesh.instanceColor.needsUpdate = true;

      const leafMeta = [];
      for (let i = 0; i < leafCount; i++) {
        const u = Math.min(1, (i + 0.5) / Math.max(1, leafCount));
        const point = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u).normalize();
        tmpNormal.crossVectors(tangent, this._refUp);
        if (tmpNormal.lengthSq() < 0.001) tmpNormal.set(1, 0, 0);
        tmpNormal.normalize();
        tmpBinormal.crossVectors(tangent, tmpNormal).normalize();

        leafMeta.push({
          u,
          point,
          tangent,
          normal: tmpNormal.clone(),
          binormal: tmpBinormal.clone(),
          radialPhase: i * 2.15 + gIdx,
          orbitRadius: 0.09 + (i % 2) * 0.05,
          scale: (gIdx === 0 ? 0.92 : 0.78) + (i % 3) * 0.14,
          splay: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 3) * 0.12),
        });
      }

      this.scene.add(flowersMesh);
      this.scene.add(coresMesh);
      this.scene.add(leavesMesh);

      this.garlands.push({
        curve,
        vineMesh,
        flowersMesh,
        coresMesh,
        leavesMesh,
        flowerCount,
        leafCount,
        flowerMeta,
        leafMeta,
        offsetSeed: gIdx * 2.3,
      });
    });
  }

  _buildFinaleBoutiqueTag() {
    const W = 2.08;
    const H = 2.92;
    const depth = 0.085;

    const halfH = this.camera.position.z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.tagHangLen = halfH + 0.35;

    this.tagPivot = new THREE.Group();
    this.tagPivot.position.set(this.tagWorldX, halfH + 0.2, 0.2);
    this.scene.add(this.tagPivot);

    const strapGeo = new THREE.CylinderGeometry(0.032, 0.032, this.tagHangLen - H * 0.45, 16);
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x1a1018, roughness: 0.7, metalness: 0.15 });
    const strap = new THREE.Mesh(strapGeo, strapMat);
    strap.position.y = -(this.tagHangLen - H * 0.45) * 0.5;
    this.tagPivot.add(strap);

    const claspGeo = new THREE.TorusGeometry(0.14, 0.026, 14, 32);
    const clasp = new THREE.Mesh(claspGeo, this.chromeMaterial);
    clasp.position.y = -(this.tagHangLen - H * 0.44);
    this.tagPivot.add(clasp);

    this.tagSpinGroup = new THREE.Group();
    this.tagSpinGroup.position.y = -this.tagHangLen;
    this.tagPivot.add(this.tagSpinGroup);

    const shape = createBoutiqueTagShape(W, H);
    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    extrudeGeo.translate(0, 0, -depth / 2);

    const bevelChromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7e4ee,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 0.9,
      envMapIntensity: 1.75,
    });
    const bodyMesh = new THREE.Mesh(extrudeGeo, bevelChromeMat);
    this.tagSpinGroup.add(bodyMesh);

    const frontPlateGeo = createNormalizedPlateGeometry(shape, W, H);
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: createTagFrontTexture(this.isMobile),
      roughness: 0.48,
      metalness: 0.05,
      clearcoat: this.isMobile ? 0 : 0.18,
      clearcoatRoughness: 0.34,
      envMapIntensity: 0.72,
    });
    const frontPlate = new THREE.Mesh(frontPlateGeo, frontMat);
    frontPlate.position.z = depth / 2 + 0.027;
    this.tagSpinGroup.add(frontPlate);

    const backPlateGeo = createNormalizedPlateGeometry(shape, W, H);
    const backMat = new THREE.MeshPhysicalMaterial({
      map: createTagBackTexture(this.isMobile),
      roughness: 0.44,
      metalness: 0.12,
      clearcoat: this.isMobile ? 0 : 0.25,
      envMapIntensity: 0.85,
    });
    const backPlate = new THREE.Mesh(backPlateGeo, backMat);
    backPlate.rotation.y = Math.PI;
    backPlate.position.z = -(depth / 2 + 0.027);
    this.tagSpinGroup.add(backPlate);

    this.tagHitMeshes = [bodyMesh, frontPlate, backPlate];
  }

  _bindEvents() {
    window.addEventListener('pointermove', (e) => {
      this.mouseNdc.x = (e.clientX / this.width) * 2 - 1;
      this.mouseNdc.y = -(e.clientY / this.height) * 2 + 1;
      this.pointerActive = true;

      if (this.tagDragging) {
        const dx = e.clientX - this.lastDragClient.x;
        const dy = e.clientY - this.lastDragClient.y;
        this.tagSpinVelY += dx * 0.0085;
        this.tagSwingVelZ -= dx * 0.0018;
        this.tagSwingVelX += dy * 0.0014;
        this.lastDragClient = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, input, select, textarea, .modal-card, .cart-drawer, .service-row, .gallery-card, .bouquet-card')) {
        return;
      }
      this.mouseNdc.x = (e.clientX / this.width) * 2 - 1;
      this.mouseNdc.y = -(e.clientY / this.height) * 2 + 1;
      this.raycaster.setFromCamera(this.mouseNdc, this.camera);

      if (this.scrollProgress > 0.78) {
        const tagHits = this.raycaster.intersectObjects(this.tagHitMeshes, false);
        if (tagHits.length) {
          this.tagDragging = true;
          this.lastDragClient = { x: e.clientX, y: e.clientY };
          this.tagSpinVelY += 0.14;
          this.onTagInteract();
          return;
        }
      }

      if (this.scrollProgress < 0.25) {
        const hits = this.raycaster.intersectObjects(this.petalHitMeshes, false);
        if (hits.length) {
          this.clickWaveTime = 0;
          const legend = PETAL_LEGENDS[this.clickLegendIdx % PETAL_LEGENDS.length];
          this.clickLegendIdx++;
          this.onPetalClick(legend);
        }
      }
    });

    window.addEventListener('pointerup', () => {
      this.tagDragging = false;
    });

    window.addEventListener('resize', () => this.resize());
  }

  startIntro() {
    this.introStarted = true;
  }

  setScroll(progress, velocity) {
    this.scrollProgress = progress;
    this.scrollVelocity = velocity;
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(this.width <= 920 ? 1 : Math.min(window.devicePixelRatio, 2));
    this._applyResponsiveLayout();
  }

  update(dt, elapsed) {
    const safeDt = Math.min(dt, 0.05);

    if (this.introStarted && this.introTime < 1) {
      this.introTime = Math.min(1, this.introTime + safeDt * 0.55);
    }

    const camX = this.scrollProgress * this.worldSpan;
    this.smoothMouse.x += ((this.pointerActive ? this.mouseNdc.x : 0) - this.smoothMouse.x) * Math.min(1, safeDt * 4.5);
    this.smoothMouse.y += ((this.pointerActive ? this.mouseNdc.y : 0) - this.smoothMouse.y) * Math.min(1, safeDt * 4.5);

    this.camera.position.x = camX + this.smoothMouse.x * 0.24;
    this.camera.position.y = this.smoothMouse.y * 0.16;
    this.camera.lookAt(camX, 0, 0);

    this.keyLight.position.set(camX + 4, 7, 8);
    this.keyLight.target.position.set(camX, 0, 0);
    this.rimLight.position.set(camX - 6, 5, 5);
    this.rimLight.target.position.set(camX, 0, 0);
    this.roseGlow.position.set(camX, -1.8, 1.8);
    this.roseGlow.intensity = 6.5 + this.scrollProgress * 6.0;

    // 1. Update Hero 3D Blooming Couture Rose
    this.clickWaveTime += safeDt * 2.4;
    const isHeroVisible = this.scrollProgress < (this.isMobile ? 0.24 : 0.34);
    const isTagVisible = this.scrollProgress > (this.isMobile ? 0.72 : 0.65);
    this.heroGroup.visible = isHeroVisible;
    this.tagPivot.visible = isTagVisible;

    // On mobile, skip WebGL rendering completely while scrolling through Studio & Catalog!
    if (this.isMobile && !isHeroVisible && !isTagVisible) {
      if (!this._canvasCleared) {
        this.renderer.clear();
        this._canvasCleared = true;
      }
      return;
    }
    this._canvasCleared = false;

    if (isHeroVisible) {
      const distCenter = this.pointerActive && this.scrollProgress < 0.2
        ? Math.hypot(this.mouseNdc.x, this.mouseNdc.y)
        : 99;
      const targetHover = distCenter < 0.48 ? 1 : 0;
      this.hoverBloom += (targetHover - this.hoverBloom) * Math.min(1, safeDt * 4.2);

      // Gentle 3D sculptural sway: tilted UPWARD (-1.12 rad around X ≈ facing skyward with slight chalice angle to viewer)
      const swayX = Math.sin(elapsed * 0.55) * 0.045;
      const swayZ = Math.sin(elapsed * 0.42) * 0.045;

      // Subtle breeze sway on the stem & entire bloom together
      this.heroStemGroup.rotation.z = swayZ * 0.45;
      this.flowerPivot.rotation.z = swayZ;

      this.flowerHead.rotation.x = -1.12 - this.smoothMouse.y * 0.18 + swayX;
      this.flowerHead.rotation.y = this.smoothMouse.x * 0.28 + Math.sin(elapsed * 0.45) * 0.12;
      this.flowerHead.rotation.z = elapsed * 0.06;
      this.flowerCoreGroup.rotation.z = -elapsed * 0.18;

      // Living breathing bloom cycle + outer-to-inner staggered opening on intro!
      const gentleCycle = 0.5 + 0.5 * Math.sin(elapsed * 0.72);
      for (let i = 0; i < this.heroPetals.length; i++) {
        const p = this.heroPetals[i];
        const ringDelay = (4 - p.ringIdx) * 0.11;
        const rawT = THREE.MathUtils.clamp((this.introTime - ringDelay) / (1 - ringDelay), 0, 1);
        const easedOpen = 1 - Math.pow(1 - rawT, 3);

        let clickPulse = 0;
        if (this.clickWaveTime < 3.0) {
          const waveDist = Math.abs(p.ringIdx * 0.48 - this.clickWaveTime * 1.45);
          clickPulse = Math.exp(-waveDist * waveDist * 4.5) * 0.26;
        }

        const baseOpenTilt = THREE.MathUtils.lerp(p.closedTilt, p.openTilt, easedOpen);
        const breathe = (gentleCycle - 0.5) * 0.10 * (0.45 + p.ringIdx * 0.16) + Math.sin(elapsed * 1.3 + p.phase) * 0.02;
        const targetTilt = baseOpenTilt - this.hoverBloom * p.hoverExtra - clickPulse - breathe;

        p.currentTilt += (targetTilt - p.currentTilt) * Math.min(1, safeDt * 6.5);
        p.hinge.rotation.x = THREE.MathUtils.clamp(p.currentTilt, -0.22, 1.42);
      }

      // Compact sculptural scale (adapted cleanly for portrait phones vs widescreen desktop)
      const mobileMul = this.isMobile ? 0.82 : 1.0;
      const bloomScale = (0.62 + 0.16 * (1 - Math.pow(1 - this.introTime, 3)) + this.hoverBloom * 0.05) * mobileMul;
      this.flowerHead.scale.setScalar(bloomScale);
    }

    // 2. Update Rolling 3D Floral Wreath / Garland (precomputed curve points & frames — zero per-frame spline lookups!)
    if (this.garlands.length > 0) {
      const velWave = THREE.MathUtils.clamp(this.scrollVelocity * 0.14, -0.5, 0.5);
      const rollAngleBase = elapsed * 0.85 + this.scrollProgress * 22.0;
      const refUp = this._refUp;
      const zAxis = this._zAxis;

      for (let g = 0; g < this.garlands.length; g++) {
        const { flowersMesh, coresMesh, leavesMesh, flowerCount, leafCount, flowerMeta, leafMeta, offsetSeed } = this.garlands[g];

        for (let i = 0; i < flowerCount; i++) {
          const meta = flowerMeta[i];
          const rollTheta = meta.radialPhase + rollAngleBase * (g === 0 ? 1 : -0.8) + meta.u * 5.0;
          const outDir = this._v3
            .copy(meta.normal).multiplyScalar(Math.cos(rollTheta))
            .addScaledVector(meta.binormal, Math.sin(rollTheta))
            .normalize();

          const waveY = Math.sin(meta.u * 12 + elapsed * 1.15 + offsetSeed) * (0.09 + Math.abs(velWave) * 0.3);
          this._dummy.position.copy(meta.point).addScaledVector(outDir, meta.orbitRadius);
          this._dummy.position.y += waveY;

          this._q1.setFromUnitVectors(zAxis, outDir);
          this._q2.setFromAxisAngle(outDir, elapsed * 0.45 + meta.spinOffset);
          this._dummy.quaternion.copy(this._q2).multiply(this._q1);

          const pulse = 1 + Math.sin(elapsed * 1.8 + i * 0.7) * 0.05;
          this._dummy.scale.setScalar(meta.scale * pulse);
          this._dummy.updateMatrix();
          flowersMesh.setMatrixAt(i, this._dummy.matrix);
          coresMesh.setMatrixAt(i, this._dummy.matrix);
        }
        flowersMesh.instanceMatrix.needsUpdate = true;
        coresMesh.instanceMatrix.needsUpdate = true;

        for (let i = 0; i < leafCount; i++) {
          const meta = leafMeta[i];
          const rollTheta = meta.radialPhase + rollAngleBase * (g === 0 ? 1 : -0.8) + meta.u * 5.0;
          const outDir = this._v3
            .copy(meta.normal).multiplyScalar(Math.cos(rollTheta))
            .addScaledVector(meta.binormal, Math.sin(rollTheta))
            .normalize();

          const waveY = Math.sin(meta.u * 12 + elapsed * 1.15 + offsetSeed) * (0.09 + Math.abs(velWave) * 0.3);
          this._dummy.position.copy(meta.point).addScaledVector(outDir, meta.orbitRadius);
          this._dummy.position.y += waveY;

          this._q1.setFromUnitVectors(refUp, meta.tangent);
          this._q2.setFromAxisAngle(meta.tangent, rollTheta);
          this._q3.setFromAxisAngle(meta.normal, meta.splay);
          this._dummy.quaternion.copy(this._q2).multiply(this._q3).multiply(this._q1);

          this._dummy.scale.setScalar(meta.scale);
          this._dummy.updateMatrix();
          leavesMesh.setMatrixAt(i, this._dummy.matrix);
        }
        leavesMesh.instanceMatrix.needsUpdate = true;
      }
    }

    // 3. Update Finale Hanging 3D VIP UDS Tag Spring Pendulum (only when visible)
    if (isTagVisible) {
      const dScroll = this.scrollProgress - this.tagPrevScroll;
      this.tagPrevScroll = this.scrollProgress;
      this.tagSwingVelZ -= dScroll * 18.0;

      const swayForceZ = -this.tagSwingZ * 16.0 - this.tagSwingVelZ * 2.2;
      this.tagSwingVelZ += swayForceZ * safeDt;
      this.tagSwingZ = THREE.MathUtils.clamp(this.tagSwingZ + this.tagSwingVelZ * safeDt, -0.55, 0.55);

      const swayForceX = -this.tagSwingX * 14.0 - this.tagSwingVelX * 2.4;
      this.tagSwingVelX += swayForceX * safeDt;
      this.tagSwingX = THREE.MathUtils.clamp(this.tagSwingX + this.tagSwingVelX * safeDt, -0.35, 0.35);

      this.tagSpinVelY *= Math.pow(0.18, safeDt);
      this.tagSpinY += (this.tagSpinVelY + Math.sin(elapsed * 0.8) * 0.04) * safeDt;

      this.tagPivot.rotation.z = this.tagSwingZ;
      this.tagPivot.rotation.x = this.tagSwingX;
      this.tagSpinGroup.rotation.y = this.tagSpinY;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
