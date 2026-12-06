"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createSceneAssets } from "./materials";
import HeritageBuilding from "./HeritageBuilding";
import InteriorHall from "./InteriorHall";
import TropicalLandscape from "./TropicalLandscape";

/**
 * Connects GSAP ScrollTrigger progress directly to the 3D camera, FOV,
 * entrance doors, and interior warm greeting glow.
 */
function ExperienceStage({ scrollState, quality, onFirstFrame }) {
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const interiorLightRef = useRef(null);
  const notifiedRef = useRef(false);

  const assets = useMemo(() => createSceneAssets(quality), [quality]);

  // Redraw signboard once Plus Jakarta Sans & Inter web fonts finish loading
  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        const rootStyle = getComputedStyle(document.documentElement);
        const display =
          rootStyle.getPropertyValue("--font-display").trim() ||
          "system-ui, -apple-system, sans-serif";
        const sans =
          rootStyle.getPropertyValue("--font-sans").trim() ||
          "system-ui, -apple-system, sans-serif";
        assets.sign.redraw(display, sans);
      });
    }
    return () => {
      active = false;
      assets.dispose();
    };
  }, [assets]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const cam = state.camera;
    const sz = state.size;
    const s = scrollState.current;
    const camProgress = s.camProgress;
    const doorProgress = s.doorProgress;

    // Responsive framing: on narrow / portrait viewports, widen the FOV and
    // pull the camera back smoothly so the heritage roof, backlit signboard, and
    // entrance columns fit comfortably without fog washout or paving seams.
    // Landscape/desktop (aspect >= 1) remains 100% unchanged.
    const aspect = sz.width / Math.max(1, sz.height);
    const portraitT = THREE.MathUtils.clamp((1 - aspect) / 0.55, 0, 1);

    const startFov = THREE.MathUtils.lerp(44, 62, portraitT);
    const endFov = THREE.MathUtils.lerp(39, 50, portraitT);

    const startZ = THREE.MathUtils.lerp(20.6, 26.2, portraitT);
    const endZ = 2.55 + portraitT * 0.35;
    const startY = 2.48;
    const endY = 1.72;

    // Subtle natural arc as camera approaches porch steps
    const arcLift = Math.sin(camProgress * Math.PI) * 0.14;

    cam.position.set(
      0,
      THREE.MathUtils.lerp(startY, endY, camProgress) + arcLift,
      THREE.MathUtils.lerp(startZ, endZ, camProgress)
    );

    // On portrait phones, aim slightly lower at the start so the building sits in the
    // upper-middle of the frame, clear of the bottom overlay text.
    const lookStartY = 2.72 - portraitT * 0.85;
    const lookY = THREE.MathUtils.lerp(lookStartY, 1.76, camProgress);
    const lookZ = THREE.MathUtils.lerp(0.2, -6.4, camProgress);
    lookTarget.set(0, lookY, lookZ);
    cam.lookAt(lookTarget);

    const targetFov = THREE.MathUtils.lerp(startFov, endFov, camProgress);
    if (Math.abs(cam.fov - targetFov) > 0.02) {
      cam.fov = targetFov;
      cam.updateProjectionMatrix();
    }

    // Swing both carved timber door leaves inward smoothly
    const maxAngle = 1.42; // ~81 degrees inward
    const angle = doorProgress * maxAngle;
    if (leftDoorRef.current) leftDoorRef.current.rotation.y = angle;
    if (rightDoorRef.current) rightDoorRef.current.rotation.y = -angle;

    // Gently bloom interior lighting as the doors part
    if (interiorLightRef.current) {
      const boost = 1 + doorProgress * 0.45;
      interiorLightRef.current.children.forEach((light, idx) => {
        const base = idx === 0 ? 22 : idx === 1 ? 16 : 14;
        light.intensity = base * boost;
      });
    }

    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onFirstFrame?.();
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={["#0d0b0a", 0.017]} />

      {/* Dusk Sky Dome */}
      <mesh material={assets.materials.sky}>
        <sphereGeometry args={[95, 24, 18]} />
      </mesh>

      {/* Cool Twilight Sky Fill + Soft Moonlight */}
      <hemisphereLight args={["#4a5c78", "#1d1610", 0.55]} />
      <directionalLight
        position={[-14, 22, 16]}
        color="#8aa2c8"
        intensity={0.48}
        castShadow={quality === "high"}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Warm Exterior Horizon Fill */}
      <directionalLight position={[12, 6, 18]} color="#ffaf60" intensity={0.36} />

      <HeritageBuilding
        materials={assets.materials}
        quality={quality}
        leftDoorRef={leftDoorRef}
        rightDoorRef={rightDoorRef}
      />
      <InteriorHall
        materials={assets.materials}
        quality={quality}
        interiorLightRef={interiorLightRef}
      />
      <TropicalLandscape materials={assets.materials} quality={quality} />

      {quality === "high" && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.42}
            luminanceThreshold={0.82}
            luminanceSmoothing={0.28}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  );
}

export default function RestaurantCanvas({ scrollState, quality = "high", onReady }) {
  const envCleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      envCleanupRef.current?.();
      envCleanupRef.current = null;
    };
  }, []);

  const handleCreated = ({ gl, scene }) => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = quality === "high" ? 0.24 : 0.18;

    envCleanupRef.current = () => {
      scene.environment = null;
      envRT.dispose();
      envScene.dispose();
      pmrem.dispose();
    };
  };

  const dpr = quality === "high" ? [1, 2] : [1, 1.5];

  return (
    <Canvas
      shadows={quality === "high"}
      dpr={dpr}
      gl={{
        antialias: quality === "high",
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      camera={{ position: [0, 2.48, 20.6], fov: 44, near: 0.15, far: 160 }}
      onCreated={handleCreated}
      style={{ touchAction: "pan-y", pointerEvents: "none" }}
      className="!absolute !inset-0 !w-full !h-full"
    >
      <ExperienceStage
        scrollState={scrollState}
        quality={quality}
        onFirstFrame={onReady}
      />
    </Canvas>
  );
}
