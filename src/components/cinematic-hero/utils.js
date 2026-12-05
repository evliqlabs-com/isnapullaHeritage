import { useSyncExternalStore } from "react";

/** Deterministic PRNG so procedural assets are identical on every load. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let webglSupported;
function hasWebGL() {
  if (webglSupported !== undefined) return webglSupported;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    webglSupported = Boolean(gl);
    if (gl) gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupported = false;
  }
  return webglSupported;
}

let cachedBaseMode;
function computeBaseMode() {
  if (!hasWebGL()) return "poster";
  const nav = window.navigator;
  if (nav.connection && nav.connection.saveData) return "poster";
  const lowMemory = nav.deviceMemory && nav.deviceMemory <= 2;
  const fewCores = nav.hardwareConcurrency && nav.hardwareConcurrency <= 2;
  if (lowMemory || fewCores) return "poster";
  const compact =
    window.innerWidth < 900 || window.matchMedia("(pointer: coarse)").matches;
  return compact ? "low" : "high";
}

/**
 * static  -> prefers-reduced-motion: no pinning, no animation
 * poster  -> pinned image crossfade (no WebGL / very low-end device)
 * low     -> real 3D, lightweight tier (phones, tablets)
 * high    -> real 3D, full tier (desktop)
 */
export function readHeroMode() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "static";
  }
  if (cachedBaseMode === undefined) cachedBaseMode = computeBaseMode();
  return cachedBaseMode;
}

function subscribe(onChange) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useHeroMode() {
  return useSyncExternalStore(subscribe, readHeroMode, () => "pending");
}
