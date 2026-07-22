"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const TRAIL_VERT = /* glsl */ `
void main() {
  gl_Position = vec4(position, 1.0);
}
`;

const TRAIL_FRAG = /* glsl */ `
uniform vec2 uResolution;
uniform sampler2D uMap;
uniform vec2 uPointer;
uniform float uDt;
uniform float uSpeed;
uniform float uTime;

vec4 permute(vec4 x){return mod(x*x*34.+x,289.);}
float snoise(vec3 v){
  const vec2 C = 1./vec2(6,3);
  const vec4 D = vec4(0,.5,1,2);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1. - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.x;
  vec3 x2 = x0 - i2 + C.y;
  vec3 x3 = x0 - D.yyy;
  i = mod(i,289.);
  vec4 p = permute( permute( permute(
      i.z + vec4(0., i1.z, i2.z, 1.))
    + i.y + vec4(0., i1.y, i2.y, 1.))
    + i.x + vec4(0., i1.x, i2.x, 1.));
  vec3 ns = .142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49. * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = floor(j - 7. * x_ ) *ns.x + ns.yyyy;
  vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 sh = -step(h, vec4(0));
  vec4 a0 = b0.xzyw + (floor(b0)*2.+ 1.).xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + (floor(b1)*2.+ 1.).xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.);
  return .5 + 12. * dot( m * m * m, vec4( dot(p0,x0), dot(p1,x1),dot(p2,x2), dot(p3,x3) ) );
}

vec3 snoiseVec3( vec3 x ){
  return vec3(
    snoise(vec3( x )*2.-1.),
    snoise(vec3( x.y - 19.1 , x.z + 33.4 , x.x + 47.2 ))*2.-1.,
    snoise(vec3( x.z + 74.2 , x.x - 124.5 , x.y + 99.4 )*2.-1.)
  );
}

vec3 curlNoise( vec3 p ){
  const float e = .1;
  vec3 dx = vec3( e   , 0.0 , 0.0 );
  vec3 dy = vec3( 0.0 , e   , 0.0 );
  vec3 dz = vec3( 0.0 , 0.0 , e   );

  vec3 p_x0 = snoiseVec3( p - dx );
  vec3 p_x1 = snoiseVec3( p + dx );
  vec3 p_y0 = snoiseVec3( p - dy );
  vec3 p_y1 = snoiseVec3( p + dy );
  vec3 p_z0 = snoiseVec3( p - dz );
  vec3 p_z1 = snoiseVec3( p + dz );

  float x = p_y1.z - p_y0.z - p_z1.y + p_z0.y;
  float y = p_z1.x - p_z0.x - p_x1.z + p_x0.z;
  float z = p_x1.y - p_x0.y - p_y1.x + p_y0.x;

  const float divisor = 1.0 / ( 2.0 * e );
  return normalize( vec3( x , y , z ) * divisor );
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  vec2 uv2 = uv + curlNoise(vec3(uv * 4. + uTime * 0.1, uTime * 0.1)).xy * uDt * 0.3;
  uv += curlNoise(vec3(uv * 2. + uTime * 0.1, uTime * 0.1)).xy * uDt * 0.15;

  vec3 mapColor = texture(uMap, uv).rgb;
  vec3 mapColor2 = texture(uMap, uv2).rgb;

  uv -= 0.5;
  uv *= 2.0;
  uv.x *= uResolution.x / uResolution.y;
  vec2 pointer = uPointer;
  pointer.x *= uResolution.x / uResolution.y;

  float d = distance(uv, pointer);

  vec3 color = mix(mapColor, mapColor2, 0.5);
  color *= 1. - uDt * 2.;
  float speed = clamp(uSpeed * 2.,0.075,0.25);
  float t = smoothstep(speed, 0., d);
  float t2 = smoothstep(speed, 0., d);
  float t3 = smoothstep(speed, 0., d);
  t2 = pow(t2,10.);
  t3 = pow(t3,4.);
  float scale = speed * 4.25; // intensity −15%
  t *= scale;
  t2 *= scale;
  t3 *= scale;

  // #EE984B trail palette (warm amber)
  vec3 accent = vec3(0.933, 0.596, 0.294);
  color = mix(color, accent * 0.65, t);
  color = mix(color, accent * 0.765, t3);
  color = mix(color, min(accent * 1.033 + vec3(0.115), vec3(1.0)), t2);

  color = clamp(color, 0.0, 1.0);
  color *= 0.765;

  gl_FragColor = vec4(color, 1.0);
}
`;

const DISPLAY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const DISPLAY_FRAG = /* glsl */ `
uniform sampler2D uTrailMap;
varying vec2 vUv;

void main() {
  vec3 color = texture2D(uTrailMap, vUv).rgb;
  float luminance = max(max(color.r, color.g), color.b);
  float alpha = smoothstep(0.02, 0.12, luminance) * 0.704;
  gl_FragColor = vec4(color, alpha);
}
`;

/**
 * Full-viewport WebGL smoke cursor trail —
 * ported from https://github.com/rock-biter/cursor-trail
 * (demo: https://cursor-trail-hazel.vercel.app)
 */
export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    // Skip coarse pointers (phones) — keep desktop/trackpad only
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const sizes = { width: window.innerWidth, height: window.innerHeight };
    const pointer = new THREE.Vector2(0, 0);
    let hasPointer = false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: window.devicePixelRatio < 2,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(sizes.width, sizes.height);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const bgGeometry = new THREE.BufferGeometry();
    bgGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
        3,
      ),
    );
    bgGeometry.setAttribute(
      "uv",
      new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2),
    );

    const createRT = () =>
      new THREE.WebGLRenderTarget(
        Math.max(1, Math.floor(sizes.width * 0.25)),
        Math.max(1, Math.floor(sizes.height * 0.25)),
        {
          type: THREE.HalfFloatType,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          depthBuffer: false,
        },
      );

    let rt1 = createRT();
    let rt2 = createRT();
    let inputRT = rt1;
    let outputRT = rt2;

    const seed = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    seed.needsUpdate = true;

    const trailMaterial = new THREE.ShaderMaterial({
      vertexShader: TRAIL_VERT,
      fragmentShader: TRAIL_FRAG,
      uniforms: {
        uResolution: {
          value: new THREE.Vector2(
            sizes.width * 0.25,
            sizes.height * 0.25,
          ),
        },
        uMap: { value: seed },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uDt: { value: 0 },
        uSpeed: { value: 0 },
        uTime: { value: 0 },
      },
      depthWrite: false,
    });

    const displayMaterial = new THREE.ShaderMaterial({
      vertexShader: DISPLAY_VERT,
      fragmentShader: DISPLAY_FRAG,
      uniforms: {
        uTrailMap: { value: null as THREE.Texture | null },
      },
      transparent: true,
      depthWrite: false,
    });

    const trailMesh = new THREE.Mesh(bgGeometry, trailMaterial);
    const displayMesh = new THREE.Mesh(bgGeometry, displayMaterial);
    const sceneTrail = new THREE.Scene();
    const sceneDisplay = new THREE.Scene();
    sceneTrail.add(trailMesh);
    sceneDisplay.add(displayMesh);

    const clock = new THREE.Clock();
    let time = 0;
    let raf = 0;
    let running = true;

    const onPointerMove = (ev: PointerEvent) => {
      hasPointer = true;
      pointer.x = (ev.clientX / sizes.width) * 2 - 1;
      pointer.y = -(ev.clientY / sizes.height) * 2 + 1;
    };

    const onResize = () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      renderer.setSize(sizes.width, sizes.height);
      const w = Math.max(1, Math.floor(sizes.width * 0.25));
      const h = Math.max(1, Math.floor(sizes.height * 0.25));
      trailMaterial.uniforms.uResolution.value.set(w, h);
      rt1.setSize(w, h);
      rt2.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    const onVisibility = () => {
      running = document.visibilityState === "visible";
      if (running) {
        clock.getDelta();
        raf = requestAnimationFrame(tic);
      }
    };

    const tic = () => {
      if (!running) return;
      raf = requestAnimationFrame(tic);

      const dt = Math.min(clock.getDelta(), 0.05);
      time += dt;

      trailMaterial.uniforms.uTime.value = time;
      const prevPointer = trailMaterial.uniforms.uPointer.value as THREE.Vector2;

      if (hasPointer) {
        trailMaterial.uniforms.uSpeed.value = THREE.MathUtils.lerp(
          trailMaterial.uniforms.uSpeed.value as number,
          Math.sqrt(
            (pointer.x - prevPointer.x) ** 2 +
              (pointer.y - prevPointer.y) ** 2,
          ),
          dt * 3,
        );
        prevPointer.lerp(pointer, dt * 15);
      } else {
        trailMaterial.uniforms.uSpeed.value = THREE.MathUtils.lerp(
          trailMaterial.uniforms.uSpeed.value as number,
          0,
          dt * 2,
        );
      }

      trailMaterial.uniforms.uDt.value = dt;

      renderer.setRenderTarget(outputRT);
      renderer.render(sceneTrail, camera);
      renderer.setRenderTarget(null);

      displayMaterial.uniforms.uTrailMap.value = outputRT.texture;
      trailMaterial.uniforms.uMap.value = outputRT.texture;

      renderer.render(sceneDisplay, camera);

      const temp = inputRT;
      inputRT = outputRT;
      outputRT = temp;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    raf = requestAnimationFrame(tic);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      rt1.dispose();
      rt2.dispose();
      seed.dispose();
      trailMaterial.dispose();
      displayMaterial.dispose();
      bgGeometry.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[40] h-full w-full mix-blend-screen"
    />
  );
}
