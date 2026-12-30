import * as THREE from 'three';

/**
 * Liquid-chrome sculpted 3D botanical starburst core.
 * Indexed SphereGeometry(1, 128, 96) ensures razor-smooth Cinema4D reflections (zero faceting).
 */
export function createFloralChromeCoreGeometry() {
  const geo = new THREE.SphereGeometry(1, 128, 96);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  const spikes = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + 0.16;
    const isMajor = i % 2 === 0;
    const zTilt = isMajor ? (i % 4 === 0 ? 0.14 : -0.14) : (i % 4 === 1 ? -0.2 : 0.2);
    const dir = new THREE.Vector3(Math.cos(angle), Math.sin(angle), zTilt).normalize();
    spikes.push({
      dir,
      amp: isMajor ? 1.46 : 1.12,
      power: isMajor ? 25.0 : 29.0,
    });
  }

  spikes.push({ dir: new THREE.Vector3(0.08, 0.06, 1.0).normalize(), amp: 0.94, power: 27.0 });
  spikes.push({ dir: new THREE.Vector3(-0.08, -0.06, -1.0).normalize(), amp: 0.94, power: 27.0 });
  spikes.push({ dir: new THREE.Vector3(-0.42, 0.38, 0.82).normalize(), amp: 0.64, power: 30.0 });
  spikes.push({ dir: new THREE.Vector3(0.42, -0.38, -0.82).normalize(), amp: 0.64, power: 30.0 });

  const baseRadius = 0.29;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    let r = baseRadius;
    for (let s = 0; s < spikes.length; s++) {
      const dot = v.dot(spikes[s].dir);
      if (dot > 0) {
        r += spikes[s].amp * (0.68 * Math.pow(dot, spikes[s].power) + 0.32 * Math.pow(dot, spikes[s].power * 2.6));
      }
    }
    v.multiplyScalar(r);
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted tactile boutique tile arranged around the Hero Fibonacci bloom sphere.
 */
export function createPetalTileGeometry() {
  const segs = 12;
  const geo = new THREE.BoxGeometry(1, 1, 1, segs, segs, segs);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v = new THREE.Vector3();

  const widthBase = 0.51;
  const widthTop = 0.39;
  const height = 0.30;
  const cornerRound = 0.16;

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = v.z + 0.5;
    const smoothT = t * t * (3 - 2 * t);
    const taper = THREE.MathUtils.lerp(widthBase, widthTop, Math.pow(smoothT, 0.82));

    const nx = v.x * 2;
    const ny = v.y * 2;
    const ax = Math.abs(nx);
    const ay = Math.abs(ny);
    const cornerDist = Math.max(
      0,
      Math.hypot(Math.max(0, ax - (1 - cornerRound)), Math.max(0, ay - (1 - cornerRound))) - cornerRound * 0.14
    );
    const bevelScale = 1 - cornerDist * 0.24;
    const rimChamfer = t > 0.85 ? 1 - Math.pow((t - 0.85) / 0.15, 2) * 0.08 : 1.0;

    let x = v.x * taper * bevelScale * rimChamfer;
    let y = v.y * taper * bevelScale * rimChamfer;
    let z = (t - 0.5) * height;

    if (t > 0.92) {
      const radial2 = nx * nx + ny * ny;
      const dish = Math.max(0, 1 - radial2 * 0.72) * 0.04;
      z -= dish * ((t - 0.92) / 0.08);
    }

    pos.setXYZ(i, x, y, z);
    if (v.z > 0.499) {
      uv.setXY(i, v.x + 0.5, v.y + 0.5);
    }
  }

  geo.groups[0].materialIndex = 1;
  geo.groups[1].materialIndex = 1;
  geo.groups[2].materialIndex = 1;
  geo.groups[3].materialIndex = 1;
  geo.groups[4].materialIndex = 0;
  geo.groups[5].materialIndex = 2;

  geo.computeVertexNormals();
  return geo;
}

export function createPetalInnerCollarGeometry() {
  const geo = new THREE.BoxGeometry(0.42, 0.42, 0.14, 4, 4, 2);
  geo.translate(0, 0, -0.15);
  return geo;
}

/**
 * Sculpted couture 3D rose/peony petal geometry for the Hero blooming flower.
 * Base sits at origin (y = 0) so rotating around X opens/closes the petal naturally from the stem!
 * Indexed high-res SphereGeometry ensures ultra-smooth velvet specular shading with ruffled lip & S-curve cup.
 */
export function createSculptedRosePetalGeometry(width = 0.85, length = 1.35, cupDepth = 0.28, ruffleAmp = 0.055, segs = 24) {
  const geo = new THREE.SphereGeometry(1, segs, segs);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i); // [-1, 1]
    const uy = pos.getY(i); // [-1, 1]
    const uz = pos.getZ(i); // [-1, 1]

    // Normalized distance from base (0) to outer petal rim (1)
    const t = (uy + 1) * 0.5;
    // Organic broad heart/peony silhouette: narrow claw at base, lush full curve near top, soft central cleft
    const silhouette = Math.sin(Math.pow(t, 0.62) * Math.PI) * (0.68 + 0.58 * Math.pow(t, 0.75));
    const heartDip = t > 0.78 ? (1 - Math.abs(ux)) * 0.065 * ((t - 0.78) / 0.22) : 0;

    const px = ux * width * silhouette;
    const py = (t - heartDip) * length;

    // Deep natural floral cup along X + graceful outward S-curl at the upper petal lip
    const x2 = ux * ux;
    const cup = x2 * cupDepth * Math.sin(t * Math.PI) * (1 - 0.25 * t);
    const lipCurl = -Math.pow(Math.max(0, t - 0.52) / 0.48, 2.2) * cupDepth * 0.95;
    // Delicate organic petal ruffle along the upper rim
    const ruffle = Math.sin(ux * Math.PI * 2.5) * ruffleAmp * Math.pow(t, 2.0);
    // Paper-thin sculpted thickness tapering toward the delicate edges
    const thickness = 0.026 * (1 - t * 0.62) * (1 - x2 * 0.45);

    const pz = uz * thickness + cup + lipCurl + ruffle;
    pos.setXYZ(i, px, py, pz);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted calyx sepal / guard leaf tucked behind the Hero 3D blooming flower.
 */
export function createHeroSepalGeometry(segW = 16, segH = 14) {
  const geo = new THREE.SphereGeometry(1, segW, segH);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i);
    const uy = pos.getY(i);
    const uz = pos.getZ(i);
    const t = (uy + 1) * 0.5;
    const w = Math.sin(t * Math.PI) * (1 - 0.35 * t);
    const px = ux * 0.34 * w;
    const py = t * 1.18;
    const pz = uz * 0.024 + Math.sin(t * Math.PI) * 0.14 - Math.pow(t, 2.2) * 0.24;
    pos.setXYZ(i, px, py, pz);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to merge multiple BufferGeometries cleanly without external addon dependency.
 */
function mergeSimpleGeometries(geoms) {
  const positions = [];
  const normals = [];
  const indices = [];
  let vertexOffset = 0;

  for (const g of geoms) {
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normals.push(norm.getX(i), norm.getY(i), norm.getZ(i));
    }
    if (g.index) {
      for (let i = 0; i < g.index.count; i++) {
        indices.push(g.index.getX(i) + vertexOffset);
      }
    } else {
      for (let i = 0; i < pos.count; i++) {
        indices.push(i + vertexOffset);
      }
    }
    vertexOffset += pos.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  merged.setIndex(indices);
  return merged;
}

/**
 * Sculpted 3D 5-petal luxury blossom geometry (double layer: 5 outer cupped petals + 5 inner rose petals)
 * used for the rolling 3D floral garland / wreath across the viewport.
 */
export function createFlowerBlossomGeometry(segW = 14, segH = 12) {
  const parts = [];

  const buildPetalRing = (petalCount, radiusOffset, len, width, cupDepth, tiltAngle, zOffset, phase) => {
    for (let k = 0; k < petalCount; k++) {
      // High-smoothness sculpted teardrop petal formed from an indexed SphereGeometry
      const g = new THREE.SphereGeometry(1, segW, segH);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Shift petal base to origin (y in [0, 2]) and sculpt organic heart-petal contour
        const t = (y + 1) * 0.5; // 0 at stem base, 1 at outer petal tip
        const widthProfile = Math.sin(Math.pow(t, 0.72) * Math.PI) * (0.85 + 0.35 * t);
        const px = x * width * widthProfile;
        const py = t * len;
        // Soft natural cup + gentle outward curl at tip
        const cup = (x * x) * cupDepth * Math.sin(t * Math.PI);
        const curl = -Math.pow(t, 2.2) * cupDepth * 0.65;
        const pz = z * 0.036 * (1 - t * 0.45) + cup + curl;

        pos.setXYZ(i, px, py, pz);
      }

      // Tilt petal gently forward into a lush bloom cup, then rotate radially around Z
      const angle = (k / petalCount) * Math.PI * 2 + phase;
      g.rotateX(tiltAngle);
      g.translate(0, radiusOffset, zOffset);
      g.rotateZ(angle);
      g.computeVertexNormals();
      parts.push(g);
    }
  };

  // Outer lush 5-petal corolla
  buildPetalRing(5, 0.03, 0.34, 0.21, 0.085, 0.38, -0.02, 0);
  // Inner delicate 5-petal rose crown (staggered 36 degrees)
  buildPetalRing(5, 0.015, 0.22, 0.145, 0.07, 0.62, 0.04, Math.PI / 5);

  return mergeSimpleGeometries(parts);
}

/**
 * Sculpted golden-pearl flower stamen core nestled inside every 3D blossom.
 */
export function createFlowerCoreGeometry() {
  const g = new THREE.SphereGeometry(0.095, 16, 12);
  g.scale(1.0, 1.0, 0.65);
  g.translate(0, 0, 0.08);
  g.computeVertexNormals();
  return g;
}

/**
 * Graceful curved botanical eucalyptus/rose leaf blade for the rolling 3D flower wreath.
 */
export function createBotanicalLeafGeometry(segW = 14, segH = 10) {
  const g = new THREE.SphereGeometry(1, segW, segH);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const t = (y + 1) * 0.5; // 0 base -> 1 pointed tip
    const profile = Math.sin(t * Math.PI) * (1 - 0.28 * t);
    const lx = x * 0.13 * profile;
    const ly = t * 0.42;
    const arch = Math.sin(t * Math.PI) * 0.06 - t * t * 0.04;
    const lz = z * 0.022 + arch;

    pos.setXYZ(i, lx, ly, lz);
  }
  g.computeVertexNormals();
  return g;
}

/**
 * Notched luxury boutique VIP / UDS Pass silhouette for the Finale interactive 3D hanging tag.
 */
export function createBoutiqueTagShape(W = 2.08, H = 2.92) {
  const hw = W / 2;
  const hh = H / 2;
  const r = 0.13;
  const chamfer = 0.34;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - chamfer);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, 0.36);
  shape.lineTo(-hw + 0.085, 0.28);
  shape.lineTo(-hw + 0.085, -0.02);
  shape.lineTo(-hw, -0.10);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const slotW = 0.42;
  const slotH = 0.09;
  const slotY = hh - 0.21;
  const hole = new THREE.Path();
  hole.moveTo(-slotW / 2 + slotH / 2, slotY - slotH / 2);
  hole.lineTo(slotW / 2 - slotH / 2, slotY - slotH / 2);
  hole.absarc(slotW / 2 - slotH / 2, slotY, slotH / 2, -Math.PI / 2, Math.PI / 2, false);
  hole.lineTo(-slotW / 2 + slotH / 2, slotY + slotH / 2);
  hole.absarc(-slotW / 2 + slotH / 2, slotY, slotH / 2, Math.PI / 2, (3 * Math.PI) / 2, false);
  shape.holes.push(hole);

  return shape;
}

export function createNormalizedPlateGeometry(shape, W = 2.08, H = 2.92) {
  const geo = new THREE.ShapeGeometry(shape, 24);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x + W / 2) / W, (y + H / 2) / H);
  }
  uv.needsUpdate = true;
  return geo;
}
