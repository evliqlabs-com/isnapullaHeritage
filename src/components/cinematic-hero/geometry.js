import * as THREE from "three";

/**
 * Box whose UVs are in "tile" units of world space, so a stone / timber
 * texture keeps a constant physical scale no matter how big the box is.
 */
export function worldBox(w, h, d, tile = 3, origin = [0, 0, 0]) {
  const geometry = new THREE.BoxGeometry(w, h, d);
  const pos = geometry.attributes.position;
  const nor = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const x = pos.getX(i) + origin[0];
    const y = pos.getY(i) + origin[1];
    const z = pos.getZ(i) + origin[2];
    let u;
    let v;
    if (nx > 0.5) {
      u = z;
      v = y;
    } else if (ny > 0.5) {
      u = x;
      v = z;
    } else {
      u = x;
      v = y;
    }
    uv.setXY(i, u / tile, v / tile);
  }
  uv.needsUpdate = true;
  return geometry;
}

export function worldPlane(w, h, tile = 3) {
  const geometry = new THREE.PlaneGeometry(w, h);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) * w) / tile, (uv.getY(i) * h) / tile);
  }
  uv.needsUpdate = true;
  return geometry;
}

/** Hipped roof with world-space UVs so tile courses read at a real scale. */
export function hipRoofGeometry(halfW, halfD, ridgeHalf, height, tile = 2.4) {
  const A = [-halfW, 0, halfD];
  const B = [halfW, 0, halfD];
  const C = [halfW, 0, -halfD];
  const D = [-halfW, 0, -halfD];
  const R1 = [-ridgeHalf, height, 0];
  const R2 = [ridgeHalf, height, 0];
  const slopeFB = Math.hypot(height, halfD);
  const slopeLR = Math.hypot(height, halfW - ridgeHalf);

  const positions = [];
  const uvs = [];
  const push = (p, u, v) => {
    positions.push(p[0], p[1], p[2]);
    uvs.push(u / tile, v / tile);
  };

  // front + back trapezoids
  push(A, -halfW, 0);
  push(B, halfW, 0);
  push(R2, ridgeHalf, slopeFB);
  push(A, -halfW, 0);
  push(R2, ridgeHalf, slopeFB);
  push(R1, -ridgeHalf, slopeFB);

  push(C, halfW, 0);
  push(D, -halfW, 0);
  push(R1, -ridgeHalf, slopeFB);
  push(C, halfW, 0);
  push(R1, -ridgeHalf, slopeFB);
  push(R2, ridgeHalf, slopeFB);

  // right + left triangles
  push(B, halfD, 0);
  push(C, -halfD, 0);
  push(R2, 0, slopeLR);

  push(D, halfD, 0);
  push(A, -halfD, 0);
  push(R1, 0, slopeLR);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  return geometry;
}

/** Lumpy sphere used for shrubs and the distant tree line. */
export function lumpySphere(detail = 3) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const lump =
      1 +
      0.2 * Math.sin(v.x * 7.1 + 1.3) * Math.sin(v.y * 5.3 + 0.4) * Math.sin(v.z * 6.2 + 2.1) +
      0.1 * Math.sin(v.x * 17.0) * Math.cos(v.z * 15.0 + v.y * 9.0);
    pos.setXYZ(i, v.x * lump, v.y * lump, v.z * lump);
  }
  geometry.computeVertexNormals();
  return geometry;
}
