import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { worldPlane, worldBox, lumpySphere } from "./geometry";

function PalmTree({ position, height = 7.5, lean = [0.08, 0.04], frondCount = 11, materials }) {
  const crownRef = useRef(null);

  const { trunkGeo, topPos, fronds } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(lean[0] * height * 0.35, height * 0.35, lean[1] * height * 0.35),
      new THREE.Vector3(lean[0] * height * 0.78, height * 0.72, lean[1] * height * 0.7),
      new THREE.Vector3(lean[0] * height, height, lean[1] * height),
    ]);
    const tube = new THREE.TubeGeometry(curve, 16, 0.19, 9, false);
    // Taper trunk toward crown
    const pos = tube.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = Math.max(0, Math.min(1, y / height));
      const pOnCurve = curve.getPoint(t);
      const scale = 1.15 - t * 0.48;
      pos.setXYZ(
        i,
        pOnCurve.x + (pos.getX(i) - pOnCurve.x) * scale,
        pos.getY(i),
        pOnCurve.z + (pos.getZ(i) - pOnCurve.z) * scale
      );
    }
    tube.computeVertexNormals();

    const end = curve.getPoint(1);
    const list = [];
    for (let i = 0; i < frondCount; i++) {
      const yaw = (i / frondCount) * Math.PI * 2 + (i % 2) * 0.18;
      const droop = 0.55 + (i % 3) * 0.22;
      const len = 2.6 + (i % 2) * 0.45;
      list.push({ yaw, droop, len });
    }
    return { trunkGeo: tube, topPos: [end.x, end.y, end.z], fronds: list };
  }, [height, lean, frondCount]);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.55 + position[0]) * 0.018;
    crownRef.current.rotation.x = Math.cos(t * 0.45 + position[2]) * 0.014;
  });

  return (
    <group position={position}>
      <mesh geometry={trunkGeo} material={materials.trunk} />
      <group ref={crownRef} position={topPos}>
        {fronds.map((f, idx) => (
          <group key={idx} rotation={[0, f.yaw, 0]}>
            <mesh
              position={[0, 0.15, f.len * 0.46]}
              rotation={[f.droop, 0, 0]}
              material={materials.frond}
            >
              <planeGeometry args={[1.35, f.len]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function TropicalLandscape({ materials, quality }) {
  const geo = useMemo(() => {
    return {
      forecourt: worldPlane(28, 30, 2.2),
      walkway: worldPlane(5.2, 22, 1.6),
      lawn: worldPlane(130, 130, 6),
      planterWall: worldBox(8.4, 0.58, 4.6, 2.2),
      shrub: lumpySphere(quality === "high" ? 3 : 2),
    };
  }, [quality]);

  const shrubs = useMemo(
    () => [
      // Flanking facade flowerbeds
      [-3.4, 0.35, 1.35, 0.75, 0.52, 0.65],
      [-4.6, 0.38, 1.4, 0.85, 0.58, 0.7],
      [-6.1, 0.36, 1.35, 0.9, 0.55, 0.7],
      [-7.6, 0.4, 1.45, 0.95, 0.62, 0.75],
      [3.4, 0.35, 1.35, 0.75, 0.52, 0.65],
      [4.6, 0.38, 1.4, 0.85, 0.58, 0.7],
      [6.1, 0.36, 1.35, 0.9, 0.55, 0.7],
      [7.6, 0.4, 1.45, 0.95, 0.62, 0.75],
      // Foreground raised stone planters
      [-6.8, 0.72, 11.2, 1.25, 0.85, 1.1],
      [-8.5, 0.78, 12.1, 1.4, 0.95, 1.2],
      [6.8, 0.72, 11.2, 1.25, 0.85, 1.1],
      [8.5, 0.78, 12.1, 1.4, 0.95, 1.2],
      // Backdrop tree silhouettes
      [-13.5, 2.6, -4.5, 3.6, 3.2, 3.2],
      [13.5, 2.6, -4.5, 3.6, 3.2, 3.2],
      [-16.0, 3.2, -9.5, 4.8, 4.2, 4.0],
      [16.0, 3.2, -9.5, 4.8, 4.2, 4.0],
    ],
    []
  );

  return (
    <group>
      {/* Surrounding night lawn */}
      <mesh
        geometry={geo.lawn}
        material={materials.ground}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 2]}
      />

      {/* Stone-paved forecourt */}
      <mesh
        geometry={geo.forecourt}
        material={materials.paving}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.0, 11.5]}
        receiveShadow={quality === "high"}
      />

      {/* Central stone entrance walkway */}
      <mesh
        geometry={geo.walkway}
        material={materials.paving}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.008, 12.5]}
      />

      {/* Flanking raised stone planter walls in foreground */}
      <mesh
        geometry={geo.planterWall}
        material={materials.stone}
        position={[-8.6, 0.28, 12.4]}
      />
      <mesh
        geometry={geo.planterWall}
        material={materials.stone}
        position={[8.6, 0.28, 12.4]}
      />

      {/* Low warm path bollards lining the approach */}
      {[-3.1, 3.1].map((x) =>
        [6.8, 11.8].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <mesh position={[0, 0.34, 0]} material={materials.bronze}>
              <cylinderGeometry args={[0.075, 0.09, 0.68, 12]} />
            </mesh>
            <mesh position={[0, 0.62, 0]} material={materials.amberGlass}>
              <cylinderGeometry args={[0.068, 0.068, 0.12, 12]} />
            </mesh>
          </group>
        ))
      )}

      {/* Shrubs & tropical undergrowth */}
      {shrubs.map(([x, y, z, sx, sy, sz], idx) => (
        <mesh
          key={idx}
          geometry={geo.shrub}
          material={materials.foliage}
          position={[x, y, z]}
          scale={[sx, sy, sz]}
        />
      ))}

      {/* Tropical Palms framing the heritage pavilion */}
      <PalmTree
        position={[-10.4, 0, 6.2]}
        height={8.8}
        lean={[0.14, 0.06]}
        frondCount={quality === "high" ? 12 : 8}
        materials={materials}
      />
      <PalmTree
        position={[10.6, 0, 5.8]}
        height={9.1}
        lean={[-0.13, 0.05]}
        frondCount={quality === "high" ? 12 : 8}
        materials={materials}
      />
      <PalmTree
        position={[-4.2, 0.2, 2.3]}
        height={4.6}
        lean={[0.06, 0.08]}
        frondCount={quality === "high" ? 10 : 7}
        materials={materials}
      />
      {quality === "high" && (
        <>
          <PalmTree
            position={[-12.8, 0, -2.4]}
            height={10.4}
            lean={[0.09, 0.03]}
            frondCount={11}
            materials={materials}
          />
          <PalmTree
            position={[12.8, 0, -2.2]}
            height={10.2}
            lean={[-0.1, 0.04]}
            frondCount={11}
            materials={materials}
          />
        </>
      )}
    </group>
  );
}
