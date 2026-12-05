import * as THREE from "three";
import { mulberry32 } from "./utils";
import {
  makeStone,
  makeWood,
  makeRoofTiles,
  makePaving,
  makeGround,
  makePlaster,
  makeTrunk,
  makeFoliage,
  makeFrond,
  makeSky,
  makeGlow,
  makeSign,
} from "./textures";

export function createSceneAssets(quality = "high") {
  const rng = mulberry32(197509);
  const texSize = quality === "high" ? 512 : 256;
  const aniso = quality === "high" ? 8 : 2;

  const stoneTex = makeStone(rng, texSize, aniso);
  const darkWoodTex = makeWood(rng, texSize, aniso, {
    base: [56, 33, 19],
    planks: 0,
  });
  const doorWoodTex = makeWood(rng, texSize, aniso, {
    base: [78, 45, 24],
    vertical: true,
  });
  const floorWoodTex = makeWood(rng, texSize, aniso, {
    base: [88, 52, 28],
    planks: 14,
  });
  const roofTex = makeRoofTiles(rng, texSize, aniso);
  const pavingTex = makePaving(rng, texSize, aniso);
  const groundTex = makeGround(rng, texSize, aniso);
  const plasterTex = makePlaster(rng, texSize, aniso);
  const trunkTex = makeTrunk(rng, aniso);
  const foliageTex = makeFoliage(rng, texSize, aniso);
  const frondTex = makeFrond(rng, aniso);
  const skyTex = makeSky();
  const glowTex = makeGlow();
  const sign = makeSign(aniso);

  const materials = {
    stone: new THREE.MeshStandardMaterial({
      map: stoneTex.map,
      bumpMap: stoneTex.bump,
      bumpScale: 0.035,
      roughness: 0.82,
      metalness: 0.04,
    }),
    stoneTrim: new THREE.MeshStandardMaterial({
      color: "#8b7355",
      bumpMap: stoneTex.bump,
      bumpScale: 0.02,
      roughness: 0.72,
      metalness: 0.06,
    }),
    plinth: new THREE.MeshStandardMaterial({
      color: "#252220",
      bumpMap: stoneTex.bump,
      bumpScale: 0.025,
      roughness: 0.55,
      metalness: 0.1,
    }),
    paving: new THREE.MeshStandardMaterial({
      map: pavingTex,
      bumpMap: pavingTex,
      bumpScale: 0.02,
      roughness: 0.36,
      metalness: 0.08,
    }),
    ground: new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.95,
      metalness: 0.0,
    }),
    darkTimber: new THREE.MeshStandardMaterial({
      map: darkWoodTex,
      bumpMap: darkWoodTex,
      bumpScale: 0.018,
      roughness: 0.62,
      metalness: 0.06,
    }),
    doorTimber: new THREE.MeshStandardMaterial({
      map: doorWoodTex,
      bumpMap: doorWoodTex,
      bumpScale: 0.022,
      roughness: 0.44,
      metalness: 0.08,
    }),
    floorTimber: new THREE.MeshStandardMaterial({
      map: floorWoodTex,
      bumpMap: floorWoodTex,
      bumpScale: 0.015,
      roughness: 0.28,
      metalness: 0.08,
    }),
    roofTiles: new THREE.MeshStandardMaterial({
      map: roofTex,
      bumpMap: roofTex,
      bumpScale: 0.04,
      roughness: 0.68,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
    plaster: new THREE.MeshStandardMaterial({
      map: plasterTex,
      bumpMap: plasterTex,
      bumpScale: 0.012,
      roughness: 0.86,
      metalness: 0.02,
    }),
    ceilingDark: new THREE.MeshStandardMaterial({
      color: "#22160e",
      roughness: 0.8,
      metalness: 0.04,
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: "#4a3723",
      roughness: 0.34,
      metalness: 0.84,
    }),
    mutedGold: new THREE.MeshStandardMaterial({
      color: "#c59b52",
      roughness: 0.28,
      metalness: 0.88,
    }),
    windowGlass: new THREE.MeshPhysicalMaterial({
      color: "#ffdcb0",
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.12,
      reflectivity: 0.85,
      depthWrite: false,
    }),
    doorGlass: new THREE.MeshPhysicalMaterial({
      color: "#ffe2ba",
      transparent: true,
      opacity: 0.28,
      roughness: 0.12,
      metalness: 0.1,
      depthWrite: false,
    }),
    signFace: new THREE.MeshStandardMaterial({
      map: sign.map,
      emissiveMap: sign.emissive,
      emissive: new THREE.Color("#ffae52"),
      emissiveIntensity: 1.55,
      roughness: 0.38,
      metalness: 0.32,
    }),
    amberGlass: new THREE.MeshStandardMaterial({
      color: "#ffbe6b",
      emissive: new THREE.Color("#ff9b38"),
      emissiveIntensity: 1.85,
      transparent: true,
      opacity: 0.88,
      roughness: 0.18,
      metalness: 0.08,
    }),
    bulbCore: new THREE.MeshBasicMaterial({
      color: "#fff0d2",
    }),
    linen: new THREE.MeshStandardMaterial({
      color: "#eadcc6",
      roughness: 0.88,
      metalness: 0.02,
    }),
    upholstery: new THREE.MeshStandardMaterial({
      color: "#7d5333",
      roughness: 0.76,
      metalness: 0.04,
    }),
    nicheGlow: new THREE.MeshStandardMaterial({
      color: "#dfC59b",
      emissive: new THREE.Color("#ffbe73"),
      emissiveIntensity: 0.68,
      roughness: 0.8,
    }),
    trunk: new THREE.MeshStandardMaterial({
      map: trunkTex,
      bumpMap: trunkTex,
      bumpScale: 0.03,
      roughness: 0.88,
    }),
    foliage: new THREE.MeshStandardMaterial({
      map: foliageTex,
      roughness: 0.84,
      metalness: 0.02,
    }),
    frond: new THREE.MeshStandardMaterial({
      map: frondTex,
      alphaTest: 0.32,
      side: THREE.DoubleSide,
      roughness: 0.66,
      metalness: 0.04,
    }),
    sky: new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      fog: false,
      depthWrite: false,
    }),
  };

  const textures = [
    stoneTex.map,
    stoneTex.bump,
    darkWoodTex,
    doorWoodTex,
    floorWoodTex,
    roofTex,
    pavingTex,
    groundTex,
    plasterTex,
    trunkTex,
    foliageTex,
    frondTex,
    skyTex,
    glowTex,
    sign.map,
    sign.emissive,
  ];

  function dispose() {
    textures.forEach((t) => t.dispose());
    Object.values(materials).forEach((m) => m.dispose());
  }

  return { materials, sign, glowTex, dispose };
}
