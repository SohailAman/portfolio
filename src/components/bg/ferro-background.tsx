"use client";

/**
 * Ferrofluid-style wavy gradient background.
 *
 * Inspired by reactbits.dev/backgrounds/ferrofluid. A fullscreen plane with a
 * custom fragment shader does fBm noise + ridged warp to produce a slow,
 * blobby gradient that looks like ferrofluid under low light.
 *
 * Tunable from the page that mounts it via the <FerroBackground /> props.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type FerroBackgroundProps = {
  /** overall zoom of the noise field. Higher = chunkier blobs. Default 1.5 */
  scale?: number;
  /** animation speed. 0.1 = slow drift. Default 0.1 */
  speed?: number;
  /** how strong the secondary warping is. 2 is the reactbits default. */
  turbulence?: number;
  /** rim sharpness. 0.27 by reactbits default. */
  rimWidth?: number;
  /** optional className for the wrapper div */
  className?: string;
};

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uTurbulence;
  uniform float uRimWidth;

  varying vec2 vUv;

  // ── hash + value noise + fBm ────────────────────────────────────────
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return v;
  }

  // ── palette ─────────────────────────────────────────────────────────
  // Three brand colors → blended with fbm output.
  vec3 palette(float t) {
    vec3 cA = vec3(0.024, 0.031, 0.059);   // --color-bg     #06080F
    vec3 cB = vec3(0.333, 0.471, 0.941);   // --color-blue   #5578F0
    vec3 cC = vec3(0.545, 0.361, 0.965);   // --color-violet #8B5CF6
    vec3 cD = vec3(0.133, 0.769, 0.812);   // --color-teal   #22C4CF

    vec3 col = mix(cA, cB, smoothstep(0.20, 0.45, t));
    col = mix(col, cC, smoothstep(0.45, 0.70, t));
    col = mix(col, cD, smoothstep(0.70, 0.92, t));
    return col;
  }

  void main() {
    vec2 uv = vUv;
    // square-space the coordinates so the warp looks consistent at any aspect ratio
    vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);

    float t = uTime * uSpeed;

    // primary warped fbm field
    vec2 q = vec2(
      fbm(p * uScale + vec2(0.0,  t)),
      fbm(p * uScale + vec2(5.2, -t * 0.7))
    );

    // secondary ridged warp
    vec2 r = vec2(
      fbm(p * uScale * 1.7 + 4.0 * q + vec2(1.7, 9.2) + t * 0.5),
      fbm(p * uScale * 1.7 + 4.0 * q + vec2(8.3, 2.8) - t * 0.4)
    );

    float f = fbm(p * uScale + uTurbulence * r + 0.4 * q);

    // ridge / ferrofluid rim — bright edge where the field crosses 0.5
    float rim = smoothstep(0.5 - uRimWidth, 0.5, f) - smoothstep(0.5, 0.5 + uRimWidth, f);
    rim = abs(rim);

    // base color from palette
    vec3 col = palette(f);

    // rim highlights
    col += rim * vec3(0.55, 0.65, 0.95) * 0.55;

    // vignette so edges fade to the page bg
    float vig = smoothstep(1.25, 0.35, length(p));
    col *= mix(0.55, 1.0, vig);

    // gentle grain
    float g = (hash(uv * uResolution + uTime) - 0.5) * 0.015;
    col += g;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function FerroBackground({
  scale = 1.5,
  speed = 0.1,
  turbulence = 2,
  rimWidth = 0.27,
  className = "",
}: FerroBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 0.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight, false);
    renderer.setClearColor(new THREE.Color("#06080F"), 1);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(mount.clientWidth, mount.clientHeight) },
      uScale: { value: scale },
      uSpeed: { value: speed },
      uTurbulence: { value: turbulence },
      uRimWidth: { value: rimWidth },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // ── suppress the THREE.Clock deprecation warning emitted by Drei upstream ──
    // The Clock class itself is fine for us; the warning is from internal usage.
    const origWarn = console.warn;
    const filteredWarn = (...args: unknown[]) => {
      const first = args[0];
      if (typeof first === "string" && first.includes("THREE.Clock")) return;
      origWarn.apply(console, args as []);
    };
    console.warn = filteredWarn;

    // ── pause rAF when scrolled off-screen ─────────────────────────────
    // The shader does fBm noise every frame; without this the GPU keeps
    // eating budget even when the page is parked somewhere past the hero.
    let raf = 0;
    let visible = false;
    let lastFrame = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastFrame >= 40 || motion.matches) {
        uniforms.uTime.value = motion.matches ? 0 : (now - start) / 1000;
        renderer.render(scene, camera);
        lastFrame = now;
      }
      if (!motion.matches) schedule();
    };
    const schedule = () => {
      if (raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) schedule();
      },
    );
    io.observe(mount);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);

    const ro = new ResizeObserver(() => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
      schedule();
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      console.warn = origWarn;
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [scale, speed, turbulence, rimWidth]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full overflow-hidden ${className}`}
    />
  );
}
