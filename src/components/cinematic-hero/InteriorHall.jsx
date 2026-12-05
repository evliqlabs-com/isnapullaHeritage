import { useMemo } from "react";
import { worldPlane, worldBox } from "./geometry";

function DiningChair({ position, rotationY, materials }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Seat */}
      <mesh position={[0, 0.46, 0]} material={materials.upholstery}>
        <boxGeometry args={[0.46, 0.07, 0.44]} />
      </mesh>
      {/* Frame */}
      <mesh position={[0, 0.42, 0]} material={materials.darkTimber}>
        <boxGeometry args={[0.48, 0.04, 0.46]} />
      </mesh>
      {/* 4 Legs */}
      {[
        [-0.2, 0.21, -0.19],
        [0.2, 0.21, -0.19],
        [-0.2, 0.21, 0.19],
        [0.2, 0.21, 0.19],
      ].map((leg, idx) => (
        <mesh key={idx} position={leg} material={materials.darkTimber}>
          <cylinderGeometry args={[0.022, 0.018, 0.42, 8]} />
        </mesh>
      ))}
      {/* Curved Backrest */}
      <mesh position={[0, 0.78, -0.2]} material={materials.darkTimber}>
        <boxGeometry args={[0.48, 0.22, 0.04]} />
      </mesh>
      <mesh position={[-0.2, 0.62, -0.2]} material={materials.darkTimber}>
        <cylinderGeometry args={[0.02, 0.02, 0.36, 8]} />
      </mesh>
      <mesh position={[0.2, 0.62, -0.2]} material={materials.darkTimber}>
        <cylinderGeometry args={[0.02, 0.02, 0.36, 8]} />
      </mesh>
    </group>
  );
}

function DiningTableSet({ position, materials, chairCount = 4 }) {
  const chairAngles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < chairCount; i++) {
      arr.push((i / chairCount) * Math.PI * 2 + 0.4);
    }
    return arr;
  }, [chairCount]);

  return (
    <group position={position}>
      {/* Pedestal base */}
      <mesh position={[0, 0.03, 0]} material={materials.darkTimber}>
        <cylinderGeometry args={[0.36, 0.4, 0.06, 16]} />
      </mesh>
      <mesh position={[0, 0.38, 0]} material={materials.darkTimber}>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 12]} />
      </mesh>

      {/* Tabletop + draped cream linen */}
      <mesh position={[0, 0.74, 0]} material={materials.linen}>
        <cylinderGeometry args={[0.68, 0.72, 0.08, 24]} />
      </mesh>
      <mesh position={[0, 0.785, 0]} material={materials.linen}>
        <cylinderGeometry args={[0.67, 0.67, 0.015, 24]} />
      </mesh>

      {/* Center warm candle votive */}
      <mesh position={[0, 0.84, 0]} material={materials.amberGlass}>
        <cylinderGeometry args={[0.045, 0.04, 0.1, 12]} />
      </mesh>
      <mesh position={[0, 0.85, 0]} material={materials.bulbCore}>
        <sphereGeometry args={[0.024, 8, 8]} />
      </mesh>

      {/* Subtle place settings & wine glasses */}
      {chairAngles.map((ang, idx) => {
        const px = Math.sin(ang) * 0.44;
        const pz = Math.cos(ang) * 0.44;
        const gx = Math.sin(ang + 0.28) * 0.38;
        const gz = Math.cos(ang + 0.28) * 0.38;
        return (
          <group key={idx}>
            <mesh position={[px, 0.798, pz]} material={materials.stoneTrim}>
              <cylinderGeometry args={[0.12, 0.1, 0.014, 14]} />
            </mesh>
            <mesh position={[gx, 0.86, gz]} material={materials.windowGlass}>
              <cylinderGeometry args={[0.03, 0.012, 0.11, 10]} />
            </mesh>
          </group>
        );
      })}

      {/* Chairs around table */}
      {chairAngles.map((ang, idx) => (
        <DiningChair
          key={idx}
          position={[Math.sin(ang) * 0.95, 0, Math.cos(ang) * 0.95]}
          rotationY={ang + Math.PI}
          materials={materials}
        />
      ))}
    </group>
  );
}

function PendantLight({ position, drop = 1.2, radius = 0.16, materials }) {
  const [x, ceilingY, z] = position;
  const globeY = ceilingY - drop;
  return (
    <group>
      {/* Cord */}
      <mesh position={[x, ceilingY - drop / 2, z]} material={materials.bronze}>
        <cylinderGeometry args={[0.008, 0.008, drop, 6]} />
      </mesh>
      {/* Brass cap */}
      <mesh position={[x, globeY + radius * 0.88, z]} material={materials.mutedGold}>
        <cylinderGeometry args={[0.035, 0.055, 0.07, 12]} />
      </mesh>
      {/* Amber hand-blown glass globe */}
      <mesh position={[x, globeY, z]} scale={[1, 1.22, 1]} material={materials.amberGlass}>
        <sphereGeometry args={[radius, 18, 16]} />
      </mesh>
      {/* Inner filament */}
      <mesh position={[x, globeY, z]} material={materials.bulbCore}>
        <sphereGeometry args={[radius * 0.34, 10, 10]} />
      </mesh>
    </group>
  );
}

export default function InteriorHall({ materials, quality, interiorLightRef }) {
  const geometries = useMemo(() => {
    return {
      floor: worldPlane(17.4, 12.2, 2.2),
      backWall: worldBox(17.6, 5.2, 0.35, 3.2),
      sideWall: worldBox(0.35, 5.2, 12.2, 3.2),
    };
  }, []);

  const pendants = useMemo(
    () => [
      // Central chandelier cluster aligned with the open entrance axis
      { pos: [0, 4.85, -3.6], drop: 1.35, r: 0.17 },
      { pos: [-0.38, 4.85, -4.0], drop: 1.62, r: 0.14 },
      { pos: [0.36, 4.85, -4.15], drop: 1.18, r: 0.15 },
      { pos: [-0.18, 4.85, -4.65], drop: 1.82, r: 0.13 },
      { pos: [0.28, 4.85, -5.05], drop: 1.48, r: 0.14 },
      // Side dining bay pendants visible through facade windows
      { pos: [-3.6, 4.85, -3.5], drop: 1.4, r: 0.16 },
      { pos: [3.6, 4.85, -3.5], drop: 1.4, r: 0.16 },
      { pos: [-6.3, 4.85, -4.2], drop: 1.45, r: 0.16 },
      { pos: [6.3, 4.85, -4.2], drop: 1.45, r: 0.16 },
    ],
    []
  );

  const slatOffsets = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 18; i++) arr.push(-5.8 + i * 0.18);
    return arr;
  }, []);

  return (
    <group position={[0, 0.24, 0]}>
      {/* Polished timber plank floor */}
      <mesh
        geometry={geometries.floor}
        material={materials.floorTimber}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, -6.0]}
        receiveShadow={quality === "high"}
      />

      {/* Ceiling & Exposed Dark Timber Beams */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 4.9, -6.0]}
        material={materials.ceilingDark}
      >
        <planeGeometry args={[17.6, 12.2]} />
      </mesh>
      {[-1.4, -2.7, -4.0, -5.3, -6.6, -7.9, -9.2, -10.5].map((z) => (
        <mesh key={z} position={[0, 4.76, z]} material={materials.darkTimber}>
          <boxGeometry args={[17.2, 0.22, 0.18]} />
        </mesh>
      ))}

      {/* Back & Side Interior Plaster Walls */}
      <mesh
        geometry={geometries.backWall}
        material={materials.plaster}
        position={[0, 2.5, -11.9]}
      />
      <mesh
        geometry={geometries.sideWall}
        material={materials.plaster}
        position={[-8.6, 2.5, -6.0]}
      />
      <mesh
        geometry={geometries.sideWall}
        material={materials.plaster}
        position={[8.6, 2.5, -6.0]}
      />

      {/* Timber Wainscoting along back wall */}
      <mesh position={[0, 0.65, -11.68]} material={materials.darkTimber}>
        <boxGeometry args={[17.2, 1.3, 0.08]} />
      </mesh>

      {/* Architectural Slatted Wood Feature Panels flanking the center niche */}
      {slatOffsets.map((x, idx) => (
        <mesh key={`slat-l-${idx}`} position={[x, 2.55, -11.66]} material={materials.darkTimber}>
          <boxGeometry args={[0.07, 4.6, 0.09]} />
        </mesh>
      ))}
      {slatOffsets.map((x, idx) => (
        <mesh
          key={`slat-r-${idx}`}
          position={[-x, 2.55, -11.66]}
          material={materials.darkTimber}
        >
          <boxGeometry args={[0.07, 4.6, 0.09]} />
        </mesh>
      ))}

      {/* Illuminated Back-Wall Heritage Arch Niche */}
      <group position={[0, 2.35, -11.62]}>
        {/* Outer timber frame */}
        <mesh material={materials.darkTimber} position={[0, 0, -0.02]}>
          <boxGeometry args={[3.4, 2.7, 0.12]} />
        </mesh>
        {/* Warm cove-lit niche interior */}
        <mesh material={materials.nicheGlow} position={[0, 0, 0.03]}>
          <boxGeometry args={[3.05, 2.38, 0.06]} />
        </mesh>
        {/* Middle shelf */}
        <mesh material={materials.darkTimber} position={[0, -0.1, 0.12]}>
          <boxGeometry args={[3.0, 0.07, 0.28]} />
        </mesh>
        {/* Decorative ceramic vessels & botanical accents on shelves */}
        {[
          [-0.95, 0.2, 0.14],
          [0.0, 0.22, 0.14],
          [0.92, 0.2, 0.14],
          [-0.6, -0.82, 0.14],
          [0.65, -0.82, 0.14],
        ].map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh material={materials.bronze}>
              <cylinderGeometry args={[0.11, 0.09, 0.28, 12]} />
            </mesh>
            <mesh position={[0, 0.28, 0]} material={materials.foliage}>
              <dodecahedronGeometry args={[0.24, 1]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Staggered Warm Pendant Lights */}
      {pendants.map((p, idx) => (
        <PendantLight
          key={idx}
          position={p.pos}
          drop={p.drop}
          radius={p.r}
          materials={materials}
        />
      ))}

      {/* Dining Room Tables & Chairs */}
      <DiningTableSet position={[-1.55, 0, -3.8]} materials={materials} chairCount={4} />
      <DiningTableSet position={[1.55, 0, -3.8]} materials={materials} chairCount={4} />
      <DiningTableSet position={[0, 0, -6.9]} materials={materials} chairCount={5} />
      {quality === "high" && (
        <>
          <DiningTableSet position={[-4.5, 0, -5.2]} materials={materials} chairCount={4} />
          <DiningTableSet position={[4.5, 0, -5.2]} materials={materials} chairCount={4} />
        </>
      )}

      {/* Warm Interior Illumination */}
      <group ref={interiorLightRef}>
        <pointLight
          position={[0, 3.45, -4.1]}
          color="#ffa84c"
          intensity={22}
          distance={16}
          decay={1.7}
        />
        <pointLight
          position={[0, 2.7, -9.6]}
          color="#ffb765"
          intensity={16}
          distance={14}
          decay={1.8}
        />
        <pointLight
          position={[-4.6, 3.3, -3.4]}
          color="#ffa242"
          intensity={14}
          distance={12}
          decay={1.8}
        />
        <pointLight
          position={[4.6, 3.3, -3.4]}
          color="#ffa242"
          intensity={14}
          distance={12}
          decay={1.8}
        />
      </group>
    </group>
  );
}
