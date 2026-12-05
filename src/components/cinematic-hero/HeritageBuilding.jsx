import { useMemo } from "react";
import { worldBox, hipRoofGeometry } from "./geometry";

function StoneColumn({ position, height = 4.2, width = 0.56, materials }) {
  const geo = useMemo(
    () => worldBox(width, height - 0.36, width, 2.2, position),
    [width, height, position]
  );

  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.1, 0]} material={materials.stoneTrim}>
        <boxGeometry args={[width + 0.16, 0.2, width + 0.16]} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, height / 2, 0]} geometry={geo} material={materials.stone} />
      {/* Capital */}
      <mesh position={[0, height - 0.1, 0]} material={materials.stoneTrim}>
        <boxGeometry args={[width + 0.18, 0.2, width + 0.18]} />
      </mesh>
    </group>
  );
}

function MullionedWindowBay({ position, width = 2.05, height = 3.45, materials }) {
  return (
    <group position={position}>
      {/* Open perimeter timber stiles */}
      <mesh position={[-width / 2, height / 2, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[0.12, height, 0.22]} />
      </mesh>
      <mesh position={[width / 2, height / 2, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[0.12, height, 0.22]} />
      </mesh>
      {/* Center vertical mullion */}
      <mesh position={[0, height / 2, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[0.07, height, 0.2]} />
      </mesh>
      {/* Horizontal transoms */}
      <mesh position={[0, height * 0.72, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[width, 0.065, 0.2]} />
      </mesh>
      <mesh position={[0, 0.04, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[width + 0.12, 0.08, 0.22]} />
      </mesh>
      <mesh position={[0, height - 0.03, 0.02]} material={materials.darkTimber}>
        <boxGeometry args={[width + 0.12, 0.08, 0.22]} />
      </mesh>
      {/* Reflective amber-tinted glass pane */}
      <mesh position={[0, height / 2, 0.01]} material={materials.windowGlass}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
      </mesh>
    </group>
  );
}

function CarvedDoorLeaf({ side = "left", materials }) {
  const dir = side === "left" ? 1 : -1;
  const leafW = 1.11;
  const leafH = 3.32;
  const centerX = dir * (leafW / 2);
  const handleX = dir * (leafW - 0.15);

  return (
    <group>
      {/* Main vertical stiles */}
      <mesh position={[dir * 0.07, leafH / 2, 0]} material={materials.doorTimber}>
        <boxGeometry args={[0.14, leafH, 0.085]} />
      </mesh>
      <mesh position={[dir * (leafW - 0.07), leafH / 2, 0]} material={materials.doorTimber}>
        <boxGeometry args={[0.14, leafH, 0.085]} />
      </mesh>

      {/* Top, middle & bottom rails */}
      <mesh position={[centerX, leafH - 0.09, 0]} material={materials.doorTimber}>
        <boxGeometry args={[leafW, 0.18, 0.085]} />
      </mesh>
      <mesh position={[centerX, 1.32, 0]} material={materials.doorTimber}>
        <boxGeometry args={[leafW, 0.18, 0.085]} />
      </mesh>
      <mesh position={[centerX, 0.12, 0]} material={materials.doorTimber}>
        <boxGeometry args={[leafW, 0.24, 0.085]} />
      </mesh>

      {/* Lower solid carved timber panel + raised moulding */}
      <mesh position={[centerX, 0.72, 0]} material={materials.darkTimber}>
        <boxGeometry args={[leafW - 0.24, 0.98, 0.055]} />
      </mesh>
      <mesh position={[centerX, 0.72, 0]} material={materials.doorTimber}>
        <boxGeometry args={[leafW - 0.38, 0.78, 0.074]} />
      </mesh>
      <mesh position={[centerX, 0.72, 0]} material={materials.bronze}>
        <boxGeometry args={[leafW - 0.52, 0.58, 0.08]} />
      </mesh>

      {/* Upper bevelled glass panel + decorative bronze lattice bars */}
      <mesh position={[centerX, 2.28, 0]} material={materials.doorGlass}>
        <boxGeometry args={[leafW - 0.26, 1.74, 0.02]} />
      </mesh>
      {[1.75, 2.28, 2.81].map((y) => (
        <mesh key={y} position={[centerX, y, 0]} material={materials.bronze}>
          <boxGeometry args={[leafW - 0.26, 0.025, 0.04]} />
        </mesh>
      ))}
      <mesh position={[centerX, 2.28, 0]} material={materials.bronze}>
        <boxGeometry args={[0.025, 1.74, 0.04]} />
      </mesh>

      {/* Hammered bronze escutcheon plate & pull handle (both faces) */}
      {[1, -1].map((zSign) => (
        <group key={zSign}>
          <mesh position={[handleX, 1.48, zSign * 0.048]} material={materials.bronze}>
            <boxGeometry args={[0.065, 0.56, 0.012]} />
          </mesh>
          <mesh position={[handleX, 1.48, zSign * 0.095]} material={materials.mutedGold}>
            <cylinderGeometry args={[0.016, 0.016, 0.44, 10]} />
          </mesh>
          {[1.64, 1.32].map((hy) => (
            <mesh
              key={hy}
              position={[handleX, hy, zSign * 0.07]}
              rotation={[Math.PI / 2, 0, 0]}
              material={materials.mutedGold}
            >
              <cylinderGeometry args={[0.013, 0.013, 0.05, 8]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export default function HeritageBuilding({
  materials,
  quality,
  leftDoorRef,
  rightDoorRef,
}) {
  const geo = useMemo(() => {
    return {
      mainRoof: hipRoofGeometry(10.3, 6.9, 5.2, 2.55, 2.1),
      upperRoof: hipRoofGeometry(5.6, 3.8, 2.1, 1.45, 1.9),
      porchRoof: hipRoofGeometry(2.85, 1.75, 1.15, 0.88, 1.8),
      doorPier: worldBox(1.18, 4.4, 0.48, 2.2),
      midPier: worldBox(0.76, 4.4, 0.48, 2.2),
      cornerPier: worldBox(1.05, 4.4, 0.48, 2.2),
      sillWall: worldBox(2.08, 0.46, 0.44, 2.2),
      lintelWall: worldBox(17.8, 0.75, 0.48, 2.4),
      doorHeader: worldBox(2.36, 0.62, 0.48, 2.2),
    };
  }, []);

  const facadeColumnXs = [-7.85, -5.05, -2.15, 2.15, 5.05, 7.85];
  const windowBayXs = [-6.45, -3.6, 3.6, 6.45];

  return (
    <group>
      {/* Stepped Dark Basalt Plinth & Entrance Steps */}
      <mesh position={[0, 0.12, -4.6]} material={materials.plinth}>
        <boxGeometry args={[18.4, 0.24, 14.8]} />
      </mesh>
      <mesh position={[0, 0.08, 3.15]} material={materials.plinth}>
        <boxGeometry args={[5.5, 0.16, 0.85]} />
      </mesh>
      <mesh position={[0, 0.04, 3.65]} material={materials.plinth}>
        <boxGeometry args={[6.1, 0.08, 0.7]} />
      </mesh>

      {/* Front Sandstone Wall Piers (leaving window bays & doorway genuinely open!) */}
      <mesh geometry={geo.doorPier} material={materials.stone} position={[-1.76, 2.44, 0]} />
      <mesh geometry={geo.doorPier} material={materials.stone} position={[1.76, 2.44, 0]} />
      <mesh geometry={geo.midPier} material={materials.stone} position={[-5.05, 2.44, 0]} />
      <mesh geometry={geo.midPier} material={materials.stone} position={[5.05, 2.44, 0]} />
      <mesh geometry={geo.cornerPier} material={materials.stone} position={[-7.95, 2.44, 0]} />
      <mesh geometry={geo.cornerPier} material={materials.stone} position={[7.95, 2.44, 0]} />

      {/* Over-door stone header & continuous upper entablature */}
      <mesh geometry={geo.doorHeader} material={materials.stone} position={[0, 3.95, 0]} />
      <mesh geometry={geo.lintelWall} material={materials.darkTimber} position={[0, 4.52, 0.04]} />

      {/* Window sills & Mullioned Glass Bays (look straight into InteriorHall!) */}
      {windowBayXs.map((wx) => (
        <group key={wx}>
          <mesh geometry={geo.sillWall} material={materials.stone} position={[wx, 0.47, 0]} />
          <MullionedWindowBay
            position={[wx, 0.7, 0]}
            width={2.02}
            height={3.46}
            materials={materials}
          />
        </group>
      ))}

      {/* 6 Facade Sandstone Columns + Timber Brackets */}
      {facadeColumnXs.map((cx) => (
        <group key={cx}>
          <StoneColumn position={[cx, 0.24, 0.44]} height={4.16} width={0.54} materials={materials} />
          {/* Timber eave corbel bracket */}
          <mesh position={[cx, 4.58, 0.72]} rotation={[0.35, 0, 0]} material={materials.darkTimber}>
            <boxGeometry args={[0.16, 0.52, 0.16]} />
          </mesh>
          {/* Warm architectural brass uplight fixture at base */}
          <mesh position={[cx, 0.28, 0.84]} material={materials.bronze}>
            <cylinderGeometry args={[0.07, 0.08, 0.08, 10]} />
          </mesh>
          <mesh position={[cx, 0.325, 0.84]} material={materials.bulbCore}>
            <cylinderGeometry args={[0.05, 0.05, 0.015, 10]} />
          </mesh>
        </group>
      ))}

      {/* Warm Golden Facade Uplights */}
      {(quality === "high" ? facadeColumnXs : [-7.85, -2.15, 2.15, 7.85]).map((cx) => (
        <pointLight
          key={`up-${cx}`}
          position={[cx, 1.15, 0.98]}
          color="#ffaa48"
          intensity={8.5}
          distance={5.8}
          decay={1.9}
        />
      ))}

      {/* Central Entrance Door Frame & Hinged Double Doors */}
      <group position={[0, 0.24, 0]}>
        {/* Carved dark timber outer door jambs & lintel */}
        <mesh position={[-1.18, 1.72, 0.02]} material={materials.darkTimber}>
          <boxGeometry args={[0.14, 3.44, 0.56]} />
        </mesh>
        <mesh position={[1.18, 1.72, 0.02]} material={materials.darkTimber}>
          <boxGeometry args={[0.14, 3.44, 0.56]} />
        </mesh>
        <mesh position={[0, 3.39, 0.02]} material={materials.darkTimber}>
          <boxGeometry args={[2.5, 0.14, 0.58]} />
        </mesh>
        {/* Brass threshold strip */}
        <mesh position={[0, 0.01, 0.02]} material={materials.mutedGold}>
          <boxGeometry args={[2.26, 0.02, 0.24]} />
        </mesh>

        {/* Left Hinged Door Leaf (pivots at x = -1.11) */}
        <group ref={leftDoorRef} position={[-1.11, 0.02, -0.02]}>
          <CarvedDoorLeaf side="left" materials={materials} />
        </group>

        {/* Right Hinged Door Leaf (pivots at x = +1.11) */}
        <group ref={rightDoorRef} position={[1.11, 0.02, -0.02]}>
          <CarvedDoorLeaf side="right" materials={materials} />
        </group>
      </group>

      {/* Projecting Entrance Portico (z = +2.35) */}
      <group>
        <StoneColumn position={[-2.05, 0.24, 2.35]} height={3.68} width={0.52} materials={materials} />
        <StoneColumn position={[2.05, 0.24, 2.35]} height={3.68} width={0.52} materials={materials} />

        {/* Portico entablature beam */}
        <mesh position={[0, 4.02, 2.35]} material={materials.darkTimber}>
          <boxGeometry args={[5.15, 0.24, 0.46]} />
        </mesh>
        <mesh position={[-2.05, 4.02, 1.18]} material={materials.darkTimber}>
          <boxGeometry args={[0.26, 0.22, 2.4]} />
        </mesh>
        <mesh position={[2.05, 4.02, 1.18]} material={materials.darkTimber}>
          <boxGeometry args={[0.26, 0.22, 2.4]} />
        </mesh>

        {/* Portico ceiling soffit & warm downlights */}
        <mesh position={[0, 3.92, 1.25]} rotation={[Math.PI / 2, 0, 0]} material={materials.ceilingDark}>
          <planeGeometry args={[4.6, 2.5]} />
        </mesh>
        {[-1.1, 0, 1.1].map((dx) => (
          <mesh key={dx} position={[dx, 3.91, 1.45]} material={materials.bulbCore}>
            <sphereGeometry args={[0.04, 8, 8]} />
          </mesh>
        ))}
        <pointLight
          position={[0, 3.65, 1.45]}
          color="#ffb35c"
          intensity={14}
          distance={6.8}
          decay={1.8}
        />

        {/* Lower Porch Hipped Clay-Tile Roof */}
        <mesh
          geometry={geo.porchRoof}
          material={materials.roofTiles}
          position={[0, 4.12, 1.35]}
        />
      </group>

      {/* Prominent Backlit Bronze & Gold Signboard above Portico */}
      <group position={[0, 5.05, 2.55]}>
        {/* Outer bronze cabinet */}
        <mesh position={[0, 0, -0.07]} material={materials.bronze}>
          <boxGeometry args={[5.48, 1.38, 0.14]} />
        </mesh>
        {/* Muted-gold bevel trim */}
        <mesh position={[0, 0, -0.02]} material={materials.mutedGold}>
          <boxGeometry args={[5.36, 1.26, 0.08]} />
        </mesh>
        {/* Illuminated Sign Face ("ISNAPULLA HERITAGE / FAMILY RESTAURANT") */}
        <mesh position={[0, 0, 0.025]} material={materials.signFace}>
          <planeGeometry args={[5.24, 1.16]} />
        </mesh>
      </group>

      {/* Main Wide Hipped Verandah Roof + Upper Heritage Tier & Finials */}
      <group>
        {/* Eave fascia board */}
        <mesh position={[0, 4.82, 0.92]} material={materials.darkTimber}>
          <boxGeometry args={[20.6, 0.2, 0.14]} />
        </mesh>
        {/* Exposed rafter tails */}
        {Array.from({ length: 17 }, (_, i) => -9.6 + i * 1.2).map((rx) => (
          <mesh key={rx} position={[rx, 4.76, 0.55]} material={materials.darkTimber}>
            <boxGeometry args={[0.1, 0.12, 0.9]} />
          </mesh>
        ))}

        {/* Main Clay Tile Hipped Roof */}
        <mesh
          geometry={geo.mainRoof}
          material={materials.roofTiles}
          position={[0, 4.85, -4.6]}
        />

        {/* Upper Central Pavilion Roof Tier + Bronze Finials */}
        <mesh
          geometry={geo.upperRoof}
          material={materials.roofTiles}
          position={[0, 6.25, -1.5]}
        />
        {[-2.1, 0, 2.1].map((fx, i) => (
          <mesh
            key={fx}
            position={[fx, i === 1 ? 7.88 : 7.82, -1.5]}
            material={materials.mutedGold}
          >
            <coneGeometry args={[0.07, i === 1 ? 0.52 : 0.38, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
