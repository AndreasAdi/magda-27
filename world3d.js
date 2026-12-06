/* ==========================================================================
   Magda · 27 — Interactive 3D World (3D Magda + 27-Candle Blue Cake + Sky Lanterns)
   ========================================================================== */

import * as THREE from "three";

const TOTAL_CANDLES = 27;
const OUTER_RING_COUNT = 16;
const INNER_RING_COUNT = 11;

const MAGDA_LINES = [
  "Thanking the Lord for twenty-seven years of grace!",
  "Blue is definitely the best color on any birthday cake.",
  "Tap any candle flame or send a wish into the starry sky!",
  "Lamentations 3:23 — His mercies are new every morning!",
  "Twenty-seven looks bright already—thank You, Lord!",
  "Psalm 118:24 — Let us rejoice and be glad in this day!"
];

const ANDREAS_LINES = [
  "Happy 27th birthday, Magda! Brought you a little blue gift!",
  "Thanking God for you—twenty-seven looks wonderful on you.",
  "Make a wish and blow out all 27 candles!",
  "Philippians 1:3 — I thank my God in all my remembrance of you.",
  "Grateful for every shared bowl of food and late-night call!"
];

const CANDLE_BLESSINGS = [
  "Grace upon grace for year 27!",
  "New mercies every morning (Lam. 3:23).",
  "Thanking God for your gentle smile!",
  "More unhurried dinners across the table.",
  "His steadfast love endures forever.",
  "Peace that guards your heart in Christ.",
  "Thanking God for late-evening laughs together.",
  "Strength for every new step ahead (Isa. 41:10).",
  "Joy in His presence (Psalm 16:11)!"
];

function createGlowTexture(innerRgba, midRgba) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.45, midRgba);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTopperTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(80, 60, 432, 452);
  grad.addColorStop(0, "#F9DC8F");
  grad.addColorStop(0.5, "#E59D23");
  grad.addColorStop(1, "#B7791F");

  ctx.beginPath();
  ctx.arc(256, 256, 212, 0, Math.PI * 2);
  ctx.fillStyle = "#123063";
  ctx.fill();
  ctx.lineWidth = 24;
  ctx.strokeStyle = grad;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 256, 180, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(249, 220, 143, 0.72)";
  ctx.stroke();

  ctx.fillStyle = "#F7FAFF";
  ctx.font = "700 185px Fraunces, Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("27", 256, 232);

  ctx.fillStyle = "#F5C054";
  ctx.font = "italic 600 54px Fraunces, Georgia, serif";
  ctx.fillText("Magda", 256, 354);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addDripRing(parent, radius, topY, dripCount, color) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.25,
    metalness: 0.06
  });
  const dropGeo = new THREE.SphereGeometry(0.088, 12, 12);

  for (let i = 0; i < dripCount; i += 1) {
    const angle = (i / dripCount) * Math.PI * 2 + (i % 2 === 0 ? 0.04 : -0.04);
    const len = 0.18 + (i % 3) * 0.11;
    const x = Math.cos(angle) * (radius + 0.01);
    const z = Math.sin(angle) * (radius + 0.01);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.055, len, 10),
      mat
    );
    stem.position.set(x, topY - len / 2, z);
    stem.castShadow = true;
    parent.add(stem);

    const drop = new THREE.Mesh(dropGeo, mat);
    drop.position.set(x, topY - len, z);
    drop.scale.set(0.85, 1.1, 0.85);
    parent.add(drop);
  }
}

function addPearlRing(parent, radius, y, count) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.35,
    metalness: 0.05
  });
  const geo = new THREE.SphereGeometry(0.072, 12, 12);

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const pearl = new THREE.Mesh(geo, mat);
    pearl.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    pearl.castShadow = true;
    parent.add(pearl);
  }
}

function createLabelSprite(initialText, accentColor = "#F5C054") {
  const c = document.createElement("canvas");
  c.width = 440;
  c.height = 96;
  const ctx = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  function draw(text) {
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);

    const w = 396;
    const h = 68;
    const x = (c.width - w) / 2;
    const y = (c.height - h) / 2;

    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 34);
    ctx.fillStyle = "rgba(10, 24, 50, 0.88)";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = accentColor;
    ctx.stroke();

    ctx.fillStyle = "#F7FAFF";
    ctx.font = "700 28px Plus Jakarta Sans, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, c.width / 2, c.height / 2 + 1);

    tex.needsUpdate = true;
  }

  draw(initialText);

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false
    })
  );
  sprite.scale.set(1.22, 0.27, 1);

  return { sprite, setText: draw };
}

/* ==========================================================================
   Interactive 3D Wax-Sealed Letter Envelope (Tap to Open Note)
   ========================================================================== */
function buildLetterEnvelope3D() {
  const root = new THREE.Group();

  // Tiny Gold Display Stand
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5c054,
    roughness: 0.28,
    metalness: 0.78
  });
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.5, 0.06, 32),
    new THREE.MeshStandardMaterial({ color: 0x123063, roughness: 0.3, metalness: 0.2 })
  );
  base.position.y = 0.03;
  base.receiveShadow = true;
  root.add(base);

  const baseRim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.018, 10, 36), goldMat);
  baseRim.rotation.x = Math.PI / 2;
  baseRim.position.y = 0.055;
  root.add(baseRim);

  // Tilted Envelope Group
  const envGroup = new THREE.Group();
  envGroup.position.set(0, 0.34, 0);
  envGroup.rotation.x = -0.34;
  root.add(envGroup);

  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xfdf8ee,
    roughness: 0.72,
    metalness: 0.02
  });
  const royalTrimMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.5
  });

  // Envelope Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48, 0.048), paperMat);
  body.castShadow = true;
  body.receiveShadow = true;
  envGroup.add(body);

  // Subtle Blue Liner Edge
  const liner = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.052), royalTrimMat);
  liner.position.y = 0.22;
  envGroup.add(liner);

  // Inner Sliding Letter Card (Slides upward when opened)
  const innerCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.42, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })
  );
  innerCard.position.set(0, 0.02, 0.008);
  envGroup.add(innerCard);

  const cardStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.025, 0.024),
    goldMat
  );
  cardStripe.position.set(0, 0.12, 0.008);
  innerCard.add(cardStripe);

  // Hinged Triangular Top Flap + Crimson-Gold Wax Seal
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, 0.24, 0.028);
  envGroup.add(flapPivot);

  const flapShape = new THREE.Shape();
  flapShape.moveTo(-0.38, 0);
  flapShape.lineTo(0.38, 0);
  flapShape.lineTo(0, -0.24);
  flapShape.closePath();

  const flapGeo = new THREE.ExtrudeGeometry(flapShape, {
    depth: 0.014,
    bevelEnabled: false
  });
  const flapMesh = new THREE.Mesh(flapGeo, paperMat);
  flapMesh.castShadow = true;
  flapPivot.add(flapMesh);

  const seal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.095, 0.026, 24),
    new THREE.MeshStandardMaterial({ color: 0xc53030, roughness: 0.35, metalness: 0.15 })
  );
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, -0.19, 0.018);
  flapPivot.add(seal);

  const sealRim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.01, 8, 24), goldMat);
  sealRim.position.set(0, -0.19, 0.032);
  flapPivot.add(sealRim);

  // Floating Label Sprite
  const label = createLabelSprite("✉ Note", "#F5C054");
  label.sprite.position.set(0, 0.88, 0);
  root.add(label.sprite);

  // Forgiving Raycast Hitbox
  const hitBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.05, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = 0.5;
  hitBox.userData.isNoteEnvelope = true;
  root.add(hitBox);

  return {
    root,
    envGroup,
    flapPivot,
    innerCard,
    hitBox
  };
}

/* ==========================================================================
   Interactive 3D Glowing Wish Star-Jar (Tap to View Sky Wishes)
   ========================================================================== */
function buildWishJar3D(glowTex) {
  const root = new THREE.Group();

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5c054,
    roughness: 0.25,
    metalness: 0.8
  });

  // Pedestal Base
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.46, 0.06, 32),
    new THREE.MeshStandardMaterial({ color: 0x123063, roughness: 0.3, metalness: 0.2 })
  );
  base.position.y = 0.03;
  base.receiveShadow = true;
  root.add(base);

  // Translucent Sky-Tinted Glass Jar
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.32,
    roughness: 0.08,
    metalness: 0.15,
    depthWrite: false
  });
  const jarBody = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.64, 28), glassMat);
  jarBody.position.y = 0.38;
  root.add(jarBody);

  const jarBottom = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.31, 0.04, 28),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.5, roughness: 0.15 })
  );
  jarBottom.position.y = 0.08;
  root.add(jarBottom);

  const jarRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 10, 28), glassMat);
  jarRim.rotation.x = Math.PI / 2;
  jarRim.position.y = 0.7;
  root.add(jarRim);

  // Inner Warm Glow Sprite
  let innerHalo = null;
  if (glowTex) {
    innerHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    innerHalo.position.y = 0.38;
    innerHalo.scale.set(0.95, 0.95, 1);
    root.add(innerHalo);
  }

  // Dynamic Floating Wish Stars Inside Jar
  const starsContainer = new THREE.Group();
  root.add(starsContainer);

  const starGeo = new THREE.OctahedronGeometry(0.056, 0);
  const starMats = [
    new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    new THREE.MeshBasicMaterial({ color: 0xf5c054 }),
    new THREE.MeshBasicMaterial({ color: 0x93c5fd })
  ];
  const jarStars = [];

  // Articulated Brushed-Gold Lid
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.73, 0);
  root.add(lidPivot);

  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.32, 0.09, 28), goldMat);
  lid.castShadow = true;
  lidPivot.add(lid);

  const lidKnob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), goldMat);
  lidKnob.position.y = 0.065;
  lidPivot.add(lidKnob);

  // Floating Label Sprite
  const label = createLabelSprite("✦ Wishes (0)", "#93C5FD");
  label.sprite.position.set(0, 1.06, 0);
  root.add(label.sprite);

  function setWishCount(count) {
    label.setText(`✦ Wishes (${count})`);
    while (starsContainer.children.length > 0) {
      starsContainer.remove(starsContainer.children[0]);
    }
    jarStars.length = 0;

    const visibleStars = count === 0 ? 1 : Math.min(count, 18);
    for (let i = 0; i < visibleStars; i += 1) {
      const m = new THREE.Mesh(starGeo, starMats[i % starMats.length]);
      const angle = i * 2.39996;
      const r = count === 0 ? 0 : 0.04 + (i % 4) * 0.045;
      const baseY = count === 0 ? 0.36 : 0.17 + (i / visibleStars) * 0.42;
      m.position.set(Math.cos(angle) * r, baseY, Math.sin(angle) * r);
      const s = count === 0 ? 1.15 : 0.78 + (i % 3) * 0.16;
      m.scale.setScalar(s);
      starsContainer.add(m);
      jarStars.push({ mesh: m, baseY, phase: i * 1.15 });
    }

    if (innerHalo) {
      innerHalo.material.opacity = Math.min(0.95, 0.35 + count * 0.08);
    }
  }

  setWishCount(0);

  // Forgiving Raycast Hitbox
  const hitBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.54, 1.15, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = 0.55;
  hitBox.userData.isWishJar = true;
  root.add(hitBox);

  return {
    root,
    lidPivot,
    jarStars,
    setWishCount,
    hitBox
  };
}

/* ==========================================================================
   Animated 3D-Standee Anime Figurine Builder (Magda & Andreas)
   ========================================================================== */
function buildAnimeFigurine(renderer, config) {
  const {
    idleSrc,
    happySrc,
    idleAspect,
    happyAspect,
    height,
    hitKey,
    pedestalColor
  } = config;
  const root = new THREE.Group();

  // Blue & Gold Collectible Figurine Pedestal Disc
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.72, 0.08, 40),
    new THREE.MeshStandardMaterial({
      color: pedestalColor,
      roughness: 0.28,
      metalness: 0.22
    })
  );
  base.position.y = 0.04;
  base.receiveShadow = true;
  root.add(base);

  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.67, 0.022, 10, 48),
    new THREE.MeshStandardMaterial({
      color: 0xf5c054,
      roughness: 0.25,
      metalness: 0.8
    })
  );
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.075;
  root.add(goldRing);

  // Soft Ground Contact Shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 32),
    new THREE.MeshBasicMaterial({
      color: 0x07142b,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.082;
  root.add(shadow);

  // Billboard Pivot (keeps character facing the viewer during 360 orbit)
  const billboardPivot = new THREE.Group();
  billboardPivot.position.y = 0.08;
  root.add(billboardPivot);

  // Feet-anchored scale & tilt group so squash/stretch never lifts shoes
  const animPivot = new THREE.Group();
  billboardPivot.add(animPivot);

  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  const idleTex = loader.load(idleSrc, (tex) => {
    const aspect = tex.image ? tex.image.width / tex.image.height : idleAspect;
    if (!isHappy) {
      applyAspect(aspect);
    }
  });
  idleTex.colorSpace = THREE.SRGBColorSpace;
  idleTex.anisotropy = maxAniso;

  let happyTex = idleTex;
  if (happySrc && happySrc !== idleSrc) {
    happyTex = loader.load(happySrc);
    happyTex.colorSpace = THREE.SRGBColorSpace;
    happyTex.anisotropy = maxAniso;
  }

  const spriteMat = new THREE.MeshBasicMaterial({
    map: idleTex,
    transparent: true,
    alphaTest: 0.04,
    side: THREE.DoubleSide
  });

  const initialWidth = height * idleAspect;
  const spriteGeo = new THREE.PlaneGeometry(initialWidth, height);
  // Shift geometry origin up so y=0 sits directly at shoes
  spriteGeo.translate(0, height / 2, 0);

  const spriteMesh = new THREE.Mesh(spriteGeo, spriteMat);
  animPivot.add(spriteMesh);

  let isHappy = false;

  function applyAspect(aspect) {
    const w = height * aspect;
    spriteMesh.scale.x = w / initialWidth;
  }

  function setPose(happy) {
    isHappy = happy;
    const tex = happy ? happyTex : idleTex;
    if (spriteMat.map !== tex) {
      spriteMat.map = tex;
      spriteMat.needsUpdate = true;
    }
    if (tex.image && tex.image.height) {
      applyAspect(tex.image.width / tex.image.height);
    } else {
      applyAspect(happy ? happyAspect : idleAspect);
    }
  }

  // Forgiving Raycast Hitbox
  const hitBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, height + 0.15, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = height / 2 + 0.08;
  hitBox.userData[hitKey] = true;
  root.add(hitBox);

  return {
    root,
    billboardPivot,
    animPivot,
    shadow,
    setPose,
    hitBox
  };
}

/* ==========================================================================
   Main 3D Scene Initialization
   ========================================================================== */
function initWorld3D() {
  const canvas = document.getElementById("world-canvas");
  const fallback = document.getElementById("webgl-fallback");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ui = () => window.BIRTHDAY_UI || {
    launchConfetti: () => {},
    showBubble: () => {},
    updateCandleStatus: () => {}
  };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (_err) {
    if (fallback) fallback.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);

  // Lighting
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e3a8a, 0.88));

  const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.35);
  keyLight.position.set(4.5, 8.2, 6.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.72);
  rimLight.position.set(-5.5, 4.5, -4.5);
  scene.add(rimLight);

  const candleLight = new THREE.PointLight(0xffb84d, 3.0, 9.5);
  candleLight.position.set(0, 2.45, 0.65);
  scene.add(candleLight);

  // Starlight Field
  const starCount = 180;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const r = 12 + Math.random() * 18;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.58;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = Math.cos(phi) * r - 1.5;
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 2;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xe0f2fe,
    size: 0.11,
    transparent: true,
    opacity: 0.85
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Distant Paper Lanterns (Echoing Twilight Dinner Photo)
  const lanternGlowTex = createGlowTexture("rgba(255, 240, 195, 0.9)", "rgba(245, 192, 84, 0.25)");
  const distantLanterns = [];
  const lanternCoords = [
    [-4.8, 3.2, -5.5],
    [4.4, 3.8, -6.2],
    [-1.4, 4.7, -7.8],
    [2.6, 2.9, -4.8],
    [-6.2, 2.2, -3.5]
  ];
  const bgLanternGeo = new THREE.SphereGeometry(0.24, 16, 14);
  const bgLanternMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
  lanternCoords.forEach(([x, y, z], idx) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const orb = new THREE.Mesh(bgLanternGeo, bgLanternMat);
    orb.scale.set(1, 1.18, 1);
    g.add(orb);
    if (lanternGlowTex) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: lanternGlowTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sp.scale.set(1.6, 1.6, 1);
      g.add(sp);
    }
    scene.add(g);
    distantLanterns.push({ group: g, baseY: y, phase: idx * 1.3 });
  });

  // Main Interactive Stage Group
  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // Floating Celestial Terrace Platform
  const terrace = new THREE.Mesh(
    new THREE.CylinderGeometry(3.35, 3.15, 0.22, 64),
    new THREE.MeshStandardMaterial({
      color: 0x0f254d,
      roughness: 0.45,
      metalness: 0.2
    })
  );
  terrace.position.y = -1.06;
  terrace.receiveShadow = true;
  stageGroup.add(terrace);

  const terraceRim = new THREE.Mesh(
    new THREE.TorusGeometry(3.35, 0.032, 12, 72),
    new THREE.MeshStandardMaterial({
      color: 0xf5c054,
      roughness: 0.3,
      metalness: 0.78
    })
  );
  terraceRim.rotation.x = Math.PI / 2;
  terraceRim.position.y = -0.95;
  stageGroup.add(terraceRim);

  // =========================================================================
  // 3D Two-Tier Blue Birthday Cake (27 Clickable Candles)
  // =========================================================================
  const cakeGroup = new THREE.Group();
  cakeGroup.position.set(0.84, -0.34, 0.12);
  cakeGroup.scale.setScalar(0.78);
  stageGroup.add(cakeGroup);

  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.08 });
  const cobaltMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.28, metalness: 0.12 });

  const standPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.28, 0.14, 48), porcelainMat);
  standPlate.position.y = -0.07;
  standPlate.receiveShadow = true;
  cakeGroup.add(standPlate);

  const standRim = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.045, 14, 64), cobaltMat);
  standRim.rotation.x = Math.PI / 2;
  standRim.position.y = -0.01;
  cakeGroup.add(standRim);

  const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.52, 0.58, 32), porcelainMat);
  standStem.position.y = -0.42;
  cakeGroup.add(standStem);

  const standFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.12, 0.16, 40), porcelainMat);
  standFoot.position.y = -0.71;
  standFoot.receiveShadow = true;
  cakeGroup.add(standFoot);

  const bottomTier = new THREE.Mesh(
    new THREE.CylinderGeometry(2.02, 2.02, 1.1, 48),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.62, metalness: 0.03 })
  );
  bottomTier.position.y = 0.55;
  bottomTier.castShadow = true;
  bottomTier.receiveShadow = true;
  cakeGroup.add(bottomTier);

  const bottomGlaze = new THREE.Mesh(
    new THREE.CylinderGeometry(2.04, 2.04, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.24, metalness: 0.06 })
  );
  bottomGlaze.position.y = 1.08;
  bottomGlaze.receiveShadow = true;
  cakeGroup.add(bottomGlaze);

  addDripRing(cakeGroup, 2.02, 1.07, 20, 0x2563eb);
  addPearlRing(cakeGroup, 2.05, 0.06, 28);

  const topTier = new THREE.Mesh(
    new THREE.CylinderGeometry(1.34, 1.34, 0.92, 48),
    new THREE.MeshStandardMaterial({ color: 0xeff6ff, roughness: 0.55, metalness: 0.03 })
  );
  topTier.position.y = 1.56;
  topTier.castShadow = true;
  topTier.receiveShadow = true;
  cakeGroup.add(topTier);

  const topGlaze = new THREE.Mesh(
    new THREE.CylinderGeometry(1.36, 1.36, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.22, metalness: 0.06 })
  );
  topGlaze.position.y = 2.0;
  topGlaze.receiveShadow = true;
  cakeGroup.add(topGlaze);

  addDripRing(cakeGroup, 1.34, 1.99, 16, 0x3b82f6);
  addPearlRing(cakeGroup, 1.37, 1.14, 22);

  // Sugar Sprinkles
  const sprinkleGeo = new THREE.CapsuleGeometry(0.025, 0.075, 4, 6);
  const sprinkleMats = [0xf5c054, 0xffffff, 0x1d4ed8, 0x60a5fa].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 })
  );
  for (let i = 0; i < 32; i += 1) {
    const r = 0.25 + ((i * 37) % 100) / 100 * 0.92;
    const a = i * 2.39996;
    const sprinkle = new THREE.Mesh(sprinkleGeo, sprinkleMats[i % sprinkleMats.length]);
    sprinkle.position.set(Math.cos(a) * r, 2.05, Math.sin(a) * r);
    sprinkle.rotation.set(Math.PI / 2, 0, a);
    cakeGroup.add(sprinkle);
  }

  // Golden "27 / Magda" Topper
  const topperGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf5c054,
    roughness: 0.25,
    metalness: 0.78
  });
  const stickGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.72, 10);
  [-0.22, 0.22].forEach((xOff) => {
    const stick = new THREE.Mesh(stickGeo, topperGoldMat);
    stick.position.set(xOff, 2.36, 0);
    cakeGroup.add(stick);
  });

  const topperTex = createTopperTexture();
  if (topperTex) {
    const medallion = new THREE.Mesh(
      new THREE.CircleGeometry(0.54, 40),
      new THREE.MeshStandardMaterial({
        map: topperTex,
        transparent: true,
        roughness: 0.35,
        metalness: 0.2,
        side: THREE.DoubleSide
      })
    );
    medallion.position.set(0, 2.95, 0);
    cakeGroup.add(medallion);
  }

  // Floating 3D Prompt Badge Indicating Candles Are Tappable
  const cakeLabel = createLabelSprite("✦ Tap Candles (27)", "#F5C054");
  cakeLabel.sprite.position.set(0, 3.92, 0);
  cakeLabel.sprite.scale.set(1.85, 0.4, 1);
  cakeGroup.add(cakeLabel.sprite);

  // 27 Interactive 3D Candles
  const flameGlowTex = createGlowTexture("rgba(255, 244, 180, 0.95)", "rgba(251, 191, 36, 0.45)");
  const waxMats = [0x2563eb, 0x60a5fa, 0xffffff].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.48 })
  );
  const wickMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
  const outerFlameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const innerFlameMat = new THREE.MeshBasicMaterial({ color: 0xfff7cc });
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });

  const waxGeo = new THREE.CylinderGeometry(0.044, 0.048, 0.44, 14);
  const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.06, 6);
  const outerFlameGeo = new THREE.ConeGeometry(0.046, 0.16, 12);
  const innerFlameGeo = new THREE.ConeGeometry(0.024, 0.095, 10);
  const hitGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.96, 8);

  const candles = [];
  const interactiveMeshes = [];

  function addCandle(index, x, baseY, z) {
    const group = new THREE.Group();
    group.position.set(x, baseY, z);

    const wax = new THREE.Mesh(waxGeo, waxMats[index % waxMats.length]);
    wax.position.y = 0.22;
    wax.castShadow = true;
    group.add(wax);

    const wick = new THREE.Mesh(wickGeo, wickMat);
    wick.position.y = 0.46;
    group.add(wick);

    const flameGroup = new THREE.Group();
    flameGroup.position.y = 0.56;
    const outerFlame = new THREE.Mesh(outerFlameGeo, outerFlameMat);
    const innerFlame = new THREE.Mesh(innerFlameGeo, innerFlameMat);
    innerFlame.position.y = -0.02;
    flameGroup.add(outerFlame, innerFlame);

    if (flameGlowTex) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: flameGlowTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sp.scale.set(0.45, 0.45, 1);
      flameGroup.add(sp);
    }

    group.add(flameGroup);

    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.y = 0.42;
    hitMesh.userData.candleIndex = index;
    group.add(hitMesh);

    cakeGroup.add(group);
    interactiveMeshes.push(hitMesh);

    candles.push({
      index,
      lit: true,
      phase: index * 0.73,
      flameGroup,
      wickTipY: baseY + 0.52,
      localX: x,
      localZ: z
    });
  }

  for (let i = 0; i < OUTER_RING_COUNT; i += 1) {
    const angle = (i / OUTER_RING_COUNT) * Math.PI * 2;
    addCandle(i, Math.cos(angle) * 1.68, 1.12, Math.sin(angle) * 1.68);
  }
  for (let i = 0; i < INNER_RING_COUNT; i += 1) {
    const angle = (i / INNER_RING_COUNT) * Math.PI * 2 + 0.28;
    addCandle(
      OUTER_RING_COUNT + i,
      Math.cos(angle) * 0.94,
      2.04,
      Math.sin(angle) * 0.94
    );
  }

  // Add Animated Anime Magda & Andreas Flanking the Cake
  const figBaseY = -0.95;
  const magda = buildAnimeFigurine(renderer, {
    idleSrc: "photos/magda-anime-idle.png",
    happySrc: "photos/magda-anime-happy.png",
    idleAspect: 421 / 960,
    happyAspect: 508 / 960,
    height: 2.32,
    hitKey: "isMagda",
    pedestalColor: 0x1d4ed8
  });
  magda.root.position.set(-1.12, figBaseY, -0.42);
  stageGroup.add(magda.root);
  interactiveMeshes.push(magda.hitBox);

  const andreas = buildAnimeFigurine(renderer, {
    idleSrc: "photos/andreas-anime-idle.png",
    happySrc: "photos/andreas-anime-happy.png",
    idleAspect: 344 / 960,
    happyAspect: 453 / 960,
    height: 2.46,
    hitKey: "isAndreas",
    pedestalColor: 0x123063
  });
  andreas.root.position.set(1.12, figBaseY, -0.42);
  stageGroup.add(andreas.root);
  interactiveMeshes.push(andreas.hitBox);

  const noteEnvelope = buildLetterEnvelope3D();
  noteEnvelope.root.position.set(-1.12, figBaseY, 1.32);
  noteEnvelope.root.rotation.y = 0.32;
  stageGroup.add(noteEnvelope.root);
  interactiveMeshes.push(noteEnvelope.hitBox);

  const wishJar = buildWishJar3D(flameGlowTex);
  wishJar.root.position.set(1.12, figBaseY, 1.32);
  stageGroup.add(wishJar.root);
  interactiveMeshes.push(wishJar.hitBox);

  // Smoke Puffs, Sparkles & Rising Wish Sky Lanterns
  const smokeGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const smokePuffs = [];
  const sparkles = [];
  const skyLanterns = [];

  function spawnSmoke(candle) {
    if (prefersReduced) return;
    for (let i = 0; i < 4; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xe2e8f0,
        transparent: true,
        opacity: 0.65
      });
      const puff = new THREE.Mesh(smokeGeo, mat);
      puff.position.set(
        candle.localX + (Math.random() - 0.5) * 0.05,
        candle.wickTipY + i * 0.04,
        candle.localZ + (Math.random() - 0.5) * 0.05
      );
      cakeGroup.add(puff);
      smokePuffs.push({
        mesh: puff,
        mat,
        vy: 0.45 + Math.random() * 0.28,
        vx: (Math.random() - 0.5) * 0.14,
        vz: (Math.random() - 0.5) * 0.14,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.35
      });
    }
  }

  const sparkleGeo = new THREE.OctahedronGeometry(0.055, 0);
  function spawnSparklesAround(character, count = 14) {
    if (prefersReduced) return;
    const colors = [0xf5c054, 0x93c5fd, 0xffffff];
    for (let i = 0; i < count; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.95
      });
      const sp = new THREE.Mesh(sparkleGeo, mat);
      const a = (i / count) * Math.PI * 2;
      sp.position.set(
        character.root.position.x + Math.cos(a) * 0.38,
        figBaseY + 1.1 + Math.random() * 0.75,
        character.root.position.z + Math.sin(a) * 0.38
      );
      stageGroup.add(sp);
      sparkles.push({
        mesh: sp,
        mat,
        vx: Math.cos(a) * (0.55 + Math.random() * 0.45),
        vy: 0.7 + Math.random() * 0.6,
        vz: Math.sin(a) * (0.55 + Math.random() * 0.45),
        life: 0,
        maxLife: 0.95
      });
    }
  }

  function spawnCandleSparkles(candle) {
    if (prefersReduced) return;
    const colors = [0xf5c054, 0xfef08a, 0x93c5fd];
    const scale = cakeGroup.scale.x;
    const cx = cakeGroup.position.x + candle.localX * scale;
    const cy = cakeGroup.position.y + candle.wickTipY * scale;
    const cz = cakeGroup.position.z + candle.localZ * scale;

    for (let i = 0; i < 5; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.95
      });
      const sp = new THREE.Mesh(sparkleGeo, mat);
      const a = (i / 5) * Math.PI * 2;
      sp.position.set(cx, cy, cz);
      sp.scale.setScalar(0.65);
      stageGroup.add(sp);
      sparkles.push({
        mesh: sp,
        mat,
        vx: Math.cos(a) * 0.45,
        vy: 0.65 + Math.random() * 0.35,
        vz: Math.sin(a) * 0.45,
        life: 0,
        maxLife: 0.65
      });
    }
  }

  const wishLanternGeo = new THREE.CylinderGeometry(0.15, 0.11, 0.28, 12);
  const wishLanternMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  function launchWishLantern() {
    const group = new THREE.Group();
    const startX = -0.35 + (Math.random() - 0.5) * 1.4;
    const startZ = -0.6 + (Math.random() - 0.5) * 0.8;
    group.position.set(startX, -0.2, startZ);

    const body = new THREE.Mesh(wishLanternGeo, wishLanternMat);
    group.add(body);

    if (lanternGlowTex) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: lanternGlowTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      halo.scale.set(1.25, 1.25, 1);
      group.add(halo);
    }

    scene.add(group);
    skyLanterns.push({
      group,
      vy: 0.68 + Math.random() * 0.24,
      swayPhase: Math.random() * Math.PI * 2,
      life: 0,
      maxLife: 11
    });
  }

  // Character, Prop & Cake State
  let magdaWaveTimer = 0;
  let andreasWaveTimer = 0;
  let celebrateTimer = 0;
  let jarPulseTimer = 0;
  let magdaLineIndex = 0;
  let andreasLineIndex = 0;
  let magdaHappy = false;
  let andreasHappy = false;
  let noteOpen = false;
  let jarOpen = false;
  let hoveredCandleIndex = -1;

  function setCandleLit(candle, lit, emitSmoke = true) {
    if (candle.lit === lit) return;
    candle.lit = lit;
    candle.flameGroup.visible = lit;
    if (!lit && emitSmoke) spawnSmoke(candle);
  }

  function getLitCount() {
    let count = 0;
    for (let i = 0; i < candles.length; i += 1) {
      if (candles[i].lit) count += 1;
    }
    return count;
  }

  function syncCandleStatus() {
    const litCount = getLitCount();
    ui().updateCandleStatus(litCount, TOTAL_CANDLES);
    cakeLabel.setText(
      litCount === 0 ? "✦ Tap Candles to Relight" : `✦ Tap Candles (${litCount})`
    );
  }

  function waveMagda(customLine) {
    magdaWaveTimer = 1.6;
    spawnSparklesAround(magda, 14);
    if (ui().sfx) ui().sfx.sparkle();
    const msg = customLine || MAGDA_LINES[magdaLineIndex % MAGDA_LINES.length];
    magdaLineIndex += 1;
    ui().showBubble(`Magda: “${msg}”`);
  }

  function waveAndreas(customLine) {
    andreasWaveTimer = 1.6;
    spawnSparklesAround(andreas, 14);
    if (ui().sfx) ui().sfx.sparkle();
    const msg = customLine || ANDREAS_LINES[andreasLineIndex % ANDREAS_LINES.length];
    andreasLineIndex += 1;
    ui().showBubble(`Andreas: “${msg}”`);
  }

  function waveBoth() {
    magdaWaveTimer = 1.6;
    andreasWaveTimer = 1.6;
    spawnSparklesAround(magda, 12);
    spawnSparklesAround(andreas, 12);
    if (ui().sfx) ui().sfx.sparkle();
    const msg = ANDREAS_LINES[andreasLineIndex % ANDREAS_LINES.length];
    andreasLineIndex += 1;
    ui().showBubble(`Andreas: “${msg}”`);
  }

  function blowOutAll(onDone) {
    candles.forEach((candle, idx) => {
      window.setTimeout(() => {
        setCandleLit(candle, false);
        if (idx === candles.length - 1) {
          syncCandleStatus();
          if (typeof onDone === "function") onDone();
        }
      }, idx * 20);
    });
  }

  function relightAll() {
    if (ui().sfx) ui().sfx.sparkle();
    candles.forEach((candle, idx) => {
      window.setTimeout(() => {
        setCandleLit(candle, true, false);
        if (idx === candles.length - 1) {
          syncCandleStatus();
          ui().showBubble("All 27 candles are glowing again!");
        }
      }, idx * 14);
    });
  }

  function celebrateWish(wishText) {
    celebrateTimer = 1.9;
    jarPulseTimer = 1.25;
    spawnSparklesAround(magda, 14);
    spawnSparklesAround(andreas, 14);
    spawnSparklesAround(wishJar, 12);
    launchWishLantern();
    if (ui().sfx) ui().sfx.celebrate();
    const hadLit = getLitCount() > 0;
    if (hadLit) {
      blowOutAll(() => {
        ui().launchConfetti(85);
      });
    } else {
      ui().launchConfetti(60);
    }
    if (wishText) {
      ui().showBubble(`Wish sent skyward: “${wishText}” — Psalm 20:4!`);
    }
  }

  // Orbit, Pointer Look & Raycast Clicks
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let lookX = 0;
  let lookY = 0;
  let targetYaw = 0.08;
  let currentYaw = 0.08;
  let targetPitch = 0.06;
  let currentPitch = 0.06;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastX = 0;
  let lastY = 0;
  let pointerTravel = 0;
  let idlePauseUntil = 0;

  function setPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    lookX = THREE.MathUtils.clamp(pointer.x, -1, 1);
    lookY = THREE.MathUtils.clamp(pointer.y, -1, 1);
  }

  canvas.addEventListener("pointerdown", (event) => {
    isDragging = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    lastX = event.clientX;
    lastY = event.clientY;
    pointerTravel = 0;
    idlePauseUntil = performance.now() + 4500;
    canvas.classList.add("is-dragging");
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    setPointer(event);
    if (isDragging) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      pointerTravel += Math.hypot(dx, dy);
      targetYaw += dx * 0.009;
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -0.18, 0.36);
      lastX = event.clientX;
      lastY = event.clientY;
      idlePauseUntil = performance.now() + 4500;
      return;
    }

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    canvas.classList.toggle("is-hover-interactive", hits.length > 0);
    if (hits.length > 0 && typeof hits[0].object.userData.candleIndex === "number") {
      hoveredCandleIndex = hits[0].object.userData.candleIndex;
    } else {
      hoveredCandleIndex = -1;
    }
  });

  canvas.addEventListener("pointerup", (event) => {
    const travel = Math.max(
      pointerTravel,
      Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY)
    );
    isDragging = false;
    canvas.classList.remove("is-dragging");

    if (travel < 12) {
      setPointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitData = hits[0].object.userData;
        if (hitData.isMagda) {
          waveMagda();
        } else if (hitData.isAndreas) {
          waveAndreas();
        } else if (hitData.isNoteEnvelope) {
          noteOpen = true;
          spawnSparklesAround(noteEnvelope, 12);
          if (ui().sfx) ui().sfx.paper();
          ui().showBubble("Opening Andreas’s birthday note…");
          window.setTimeout(() => {
            if (typeof ui().openNoteModal === "function") ui().openNoteModal();
          }, 300);
        } else if (hitData.isWishJar) {
          jarOpen = true;
          jarPulseTimer = 0.8;
          spawnSparklesAround(wishJar, 12);
          if (ui().sfx) ui().sfx.paper();
          ui().showBubble("Peeking inside your Year 27 wish jar…");
          window.setTimeout(() => {
            if (typeof ui().openWishesModal === "function") ui().openWishesModal();
          }, 300);
        } else if (typeof hitData.candleIndex === "number") {
          const candle = candles[hitData.candleIndex];
          if (candle) {
            const nextState = !candle.lit;
            setCandleLit(candle, nextState);
            spawnCandleSparkles(candle);
            syncCandleStatus();
            if (ui().sfx) {
              if (nextState) ui().sfx.sparkle();
              else ui().sfx.puff();
            }
            const blessing = CANDLE_BLESSINGS[candle.index % CANDLE_BLESSINGS.length];
            ui().showBubble(
              nextState
                ? `Candle #${candle.index + 1} relit!`
                : `Candle #${candle.index + 1}: ${blessing}`
            );
          }
        }
      }
    }
  });

  canvas.addEventListener("pointercancel", () => {
    isDragging = false;
    canvas.classList.remove("is-dragging");
  });

  // Responsive Viewport Sizing (Balanced Trio + Front 3D Note & Jar — Phone First)
  function handleResize() {
    const w = window.innerWidth || 800;
    const h = window.innerHeight || 600;
    const aspect = w / h;
    const isPortrait = aspect < 0.78;
    camera.aspect = aspect;

    if (isPortrait) {
      cakeGroup.position.set(0, -0.38, 0.36);
      cakeGroup.scale.setScalar(0.62);
      magda.root.position.set(-1.12, figBaseY, -0.52);
      andreas.root.position.set(1.12, figBaseY, -0.52);
      noteEnvelope.root.position.set(-1.12, figBaseY, 1.32);
      noteEnvelope.root.rotation.y = 0.32;
      wishJar.root.position.set(1.12, figBaseY, 1.32);
      stageGroup.position.y = 0.18;
    } else {
      cakeGroup.position.set(0, -0.38, 0.42);
      cakeGroup.scale.setScalar(0.72);
      magda.root.position.set(-1.42, figBaseY, -0.5);
      andreas.root.position.set(1.42, figBaseY, -0.5);
      noteEnvelope.root.position.set(-1.55, figBaseY, 1.32);
      noteEnvelope.root.rotation.y = 0.35;
      wishJar.root.position.set(1.55, figBaseY, 1.32);
      stageGroup.position.y = 0;
    }

    const vFovRad = THREE.MathUtils.degToRad(camera.fov);
    const neededWidth = isPortrait ? 4.45 : 5.6;
    const zForWidth = neededWidth / (2 * Math.tan(vFovRad / 2) * aspect);
    camera.position.z = THREE.MathUtils.clamp(zForWidth, isPortrait ? 8.6 : 7.5, 14.8);
    camera.position.y = isPortrait ? 2.28 : 2.18;
    camera.lookAt(0, isPortrait ? 0.08 : 0.25, 0.15);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", handleResize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", handleResize);
  }
  handleResize();

  // Render Loop
  let prevTime = performance.now();
  function animate(now) {
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;
    const tSec = now * 0.001;

    if (!prefersReduced && !isDragging && now > idlePauseUntil) {
      targetYaw += dt * 0.08;
    }

    currentYaw += (targetYaw - currentYaw) * 0.1;
    currentPitch += (targetPitch - currentPitch) * 0.1;
    stageGroup.rotation.y = currentYaw;
    stageGroup.rotation.x = currentPitch;

    // Twinkle stars & bob background lanterns
    if (!prefersReduced) {
      stars.rotation.y = tSec * 0.015;
      for (let i = 0; i < distantLanterns.length; i += 1) {
        const l = distantLanterns[i];
        l.group.position.y = l.baseY + Math.sin(tSec * 0.9 + l.phase) * 0.16;
      }
    }

    // Animate Both Figurines (Billboard Face Viewer, Idle Breath, Cursor Tilt, Hop)
    function updateCharacterMotion(charObj, localWaveTimer, phaseOffset, canSwapPose) {
      charObj.billboardPivot.rotation.y = -currentYaw;

      let hopY = 0;
      let breathY = prefersReduced ? 1 : 1 + Math.sin(tSec * 2.5 + phaseOffset) * 0.018;
      let breathX = prefersReduced ? 1 : 1 - Math.sin(tSec * 2.5 + phaseOffset) * 0.012;
      let swayZ = 0;

      if (celebrateTimer > 0) {
        const p = 1 - celebrateTimer / 1.9;
        hopY = Math.abs(Math.sin(p * Math.PI * 3)) * 0.26;
        swayZ = Math.sin(tSec * 12 + phaseOffset) * 0.06;
        if (!canSwapPose) {
          breathY += 0.04;
          breathX += 0.03;
        }
      } else if (localWaveTimer > 0) {
        const p = 1 - localWaveTimer / 1.6;
        hopY = Math.abs(Math.sin(p * Math.PI * 2)) * 0.2;
        swayZ = Math.sin(tSec * 10 + phaseOffset) * 0.05;
        if (!canSwapPose) {
          breathY += 0.03;
          breathX += 0.02;
        }
      }

      charObj.animPivot.position.y = hopY;
      charObj.animPivot.scale.set(breathX, breathY, 1);
      charObj.animPivot.rotation.y += (lookX * 0.18 - charObj.animPivot.rotation.y) * 0.1;
      charObj.animPivot.rotation.x += (-lookY * 0.07 - charObj.animPivot.rotation.x) * 0.1;
      charObj.animPivot.rotation.z += (swayZ - charObj.animPivot.rotation.z) * 0.18;
      charObj.shadow.scale.setScalar(Math.max(0.68, 1 - hopY * 0.75));
    }

    if (celebrateTimer > 0) celebrateTimer = Math.max(0, celebrateTimer - dt);
    if (magdaWaveTimer > 0) magdaWaveTimer = Math.max(0, magdaWaveTimer - dt);
    if (andreasWaveTimer > 0) andreasWaveTimer = Math.max(0, andreasWaveTimer - dt);

    const shouldMagdaBeHappy = magdaWaveTimer > 0 || celebrateTimer > 0;
    if (shouldMagdaBeHappy !== magdaHappy) {
      magdaHappy = shouldMagdaBeHappy;
      magda.setPose(shouldMagdaBeHappy);
    }

    const shouldAndreasBeHappy = andreasWaveTimer > 0 || celebrateTimer > 0;
    if (shouldAndreasBeHappy !== andreasHappy) {
      andreasHappy = shouldAndreasBeHappy;
      andreas.setPose(shouldAndreasBeHappy);
    }

    updateCharacterMotion(magda, magdaWaveTimer, 0, true);
    updateCharacterMotion(andreas, andreasWaveTimer, 1.3, true);

    // Animate 3D Letter Envelope (Idle hover + Open Flap & Sliding Card)
    const envTargetY = noteOpen ? 0.42 : prefersReduced ? 0.34 : 0.34 + Math.sin(tSec * 2.1) * 0.025;
    const flapTargetRot = noteOpen ? -2.05 : 0;
    const cardTargetY = noteOpen ? 0.28 : 0.02;
    noteEnvelope.envGroup.position.y += (envTargetY - noteEnvelope.envGroup.position.y) * 0.14;
    noteEnvelope.flapPivot.rotation.x += (flapTargetRot - noteEnvelope.flapPivot.rotation.x) * 0.15;
    noteEnvelope.innerCard.position.y += (cardTargetY - noteEnvelope.innerCard.position.y) * 0.14;

    // Animate 3D Wish Star-Jar (Floating Stars, Lid Pop & Celebrate Bounce)
    if (jarPulseTimer > 0) jarPulseTimer = Math.max(0, jarPulseTimer - dt);
    const jarScale = jarPulseTimer > 0 ? 1 + Math.sin(jarPulseTimer * 14) * 0.05 : 1;
    wishJar.root.scale.setScalar(jarScale);

    const lidTargetY = jarOpen ? 0.92 : 0.73;
    const lidTargetTilt = jarOpen ? -0.35 : 0;
    wishJar.lidPivot.position.y += (lidTargetY - wishJar.lidPivot.position.y) * 0.15;
    wishJar.lidPivot.rotation.z += (lidTargetTilt - wishJar.lidPivot.rotation.z) * 0.15;

    if (!prefersReduced) {
      for (let i = 0; i < wishJar.jarStars.length; i += 1) {
        const s = wishJar.jarStars[i];
        s.mesh.position.y = s.baseY + Math.sin(tSec * 2.3 + s.phase) * 0.026;
        s.mesh.rotation.y = tSec * 1.1 + s.phase;
      }
    }

    // Bob 3D Cake Prompt Badge & Flicker 27 Flames
    if (!prefersReduced) {
      cakeLabel.sprite.position.y = 3.92 + Math.sin(tSec * 2.4) * 0.06;
    }

    let litCount = 0;
    for (let i = 0; i < candles.length; i += 1) {
      const c = candles[i];
      if (c.lit) {
        litCount += 1;
        const hoverBoost = i === hoveredCandleIndex ? 1.35 : 1;
        if (!prefersReduced) {
          const wobble = Math.sin(tSec * 9.5 + c.phase) * 0.12;
          const pulse = (1 + Math.sin(tSec * 12 + c.phase * 1.4) * 0.1) * hoverBoost;
          c.flameGroup.scale.set(
            pulse,
            (1 + Math.cos(tSec * 11 + c.phase) * 0.14) * hoverBoost,
            pulse
          );
          c.flameGroup.rotation.z = wobble;
        } else {
          c.flameGroup.scale.setScalar(hoverBoost);
        }
      }
    }
    const targetLight = (litCount / TOTAL_CANDLES) * 3.0;
    candleLight.intensity += (targetLight - candleLight.intensity) * 0.12;

    // Update Smoke Puffs
    for (let i = smokePuffs.length - 1; i >= 0; i -= 1) {
      const p = smokePuffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        cakeGroup.remove(p.mesh);
        p.mat.dispose();
        smokePuffs.splice(i, 1);
      } else {
        const progress = p.life / p.maxLife;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        const s = 1 + progress * 1.8;
        p.mesh.scale.set(s, s, s);
        p.mat.opacity = 0.65 * (1 - progress);
      }
    }

    // Update Sparkles Around Magda
    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const sp = sparkles[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        stageGroup.remove(sp.mesh);
        sp.mat.dispose();
        sparkles.splice(i, 1);
      } else {
        const progress = sp.life / sp.maxLife;
        sp.mesh.position.x += sp.vx * dt;
        sp.mesh.position.y += sp.vy * dt;
        sp.mesh.position.z += sp.vz * dt;
        sp.mesh.rotation.y += dt * 4;
        sp.mat.opacity = 1 - progress;
      }
    }

    // Update Rising Wish Sky Lanterns
    for (let i = skyLanterns.length - 1; i >= 0; i -= 1) {
      const l = skyLanterns[i];
      l.life += dt;
      if (l.life >= l.maxLife) {
        scene.remove(l.group);
        skyLanterns.splice(i, 1);
      } else {
        l.group.position.y += l.vy * dt;
        l.group.position.x += Math.sin(tSec * 1.3 + l.swayPhase) * 0.18 * dt;
      }
    }

    renderer.render(scene, camera);
    window.requestAnimationFrame(animate);
  }

  window.MAGDA_WORLD = {
    blowOutAll,
    relightAll,
    waveMagda,
    waveAndreas,
    waveBoth,
    celebrateWish,
    syncWishCount: (count) => wishJar.setWishCount(count),
    onModalClosed: () => {
      noteOpen = false;
      jarOpen = false;
    },
    spinScene: () => {
      targetYaw += Math.PI * 2;
      idlePauseUntil = performance.now() + 3000;
    },
    getLitCount
  };

  if (typeof ui().getWishCount === "function") {
    wishJar.setWishCount(ui().getWishCount());
  }
  syncCandleStatus();
  window.requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", initWorld3D);
