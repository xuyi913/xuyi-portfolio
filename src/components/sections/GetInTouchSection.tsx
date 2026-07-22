"use client";

/**
 * Interactive glossy sphere packing — inspired by
 * https://codepen.io/soju22/pen/qBezBeo (Kevin Levron / threejs-components)
 * Colors: white · gold · orange on black.
 */

import { useEffect, useRef, useState } from "react";
import { Download, Mail } from "lucide-react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { contactLinks } from "@/data/site";
import { CapsulePill } from "@/components/ui/CapsulePill";

const COLORS = [0xffffff, 0xf0c060, 0xee984b];
const COUNT = 80;

type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: number;
};

export function GetInTouchSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeCapsule, setActiveCapsule] = useState<"email" | "resume" | null>(
    null,
  );

  const email =
    contactLinks.find((l) => l.label === "Email")?.href ??
    "mailto:1943379876@qq.com";

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x050505, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 22);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    scene.add(new THREE.AmbientLight(0xb8b8b8, 0.5));
    const key = new THREE.PointLight(0xc8c8c8, 32, 60);
    key.position.set(4, 8, 10);
    scene.add(key);
    const fill = new THREE.PointLight(0x9a9a9a, 14, 50);
    fill.position.set(-6, -2, 8);
    scene.add(fill);

    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshPhysicalMaterial({
      metalness: 0.22,
      roughness: 0.28,
      clearcoat: 0.75,
      clearcoatRoughness: 0.28,
      reflectivity: 0.45,
      envMapIntensity: 0.55,
    });
    const mesh = new THREE.InstancedMesh(geometry, material, COUNT);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const balls: Ball[] = [];

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    for (let i = 0; i < COUNT; i++) {
      const r = rand(0.4, 1.2);
      balls.push({
        x: rand(-6, 6),
        y: rand(-3, 5),
        vx: rand(-0.02, 0.02),
        vy: rand(-0.02, 0.02),
        r,
        color: COLORS[i % COLORS.length],
      });
      color.setHex(COLORS[i % COLORS.length]);
      mesh.setColorAt(i, color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    const mouse = new THREE.Vector2(9999, 9999);
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    let hasMouse = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      hasMouse = true;
    };
    const onPointerLeave = () => {
      hasMouse = false;
    };

    let w = 1;
    let h = 1;
    let viewW = 8;
    let viewH = 8;

    const resize = () => {
      const { clientWidth, clientHeight } = wrap;
      w = Math.max(1, clientWidth);
      h = Math.max(1, clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dist = camera.position.z;
      const vFov = (camera.fov * Math.PI) / 180;
      viewH = 2 * Math.tan(vFov / 2) * dist * 0.92;
      viewW = viewH * camera.aspect;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);

    const gravity = 0.012;
    const damping = 0.988;
    let raf = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      raf = requestAnimationFrame(tick);

      let mx = 0;
      let my = 0;
      if (hasMouse) {
        raycaster.setFromCamera(mouse, camera);
        if (raycaster.ray.intersectPlane(plane, hit)) {
          mx = hit.x;
          my = hit.y;
        }
      }

      const boundX = viewW / 2;
      const boundY = viewH / 2;

      for (let i = 0; i < COUNT; i++) {
        const b = balls[i];
        b.vy -= gravity;

        if (hasMouse) {
          const dx = mx - b.x;
          const dy = my - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 16) {
            const d = Math.sqrt(d2) || 0.001;
            const force = (1 - d / 4) * 0.08;
            // pull lightly toward cursor like the reference packing feel
            b.vx += (dx / d) * force * 0.35;
            b.vy += (dy / d) * force * 0.35;
          }
        }

        b.vx *= damping;
        b.vy *= damping;
        b.x += b.vx;
        b.y += b.vy;

        // walls
        if (b.x - b.r < -boundX) {
          b.x = -boundX + b.r;
          b.vx *= -0.55;
        } else if (b.x + b.r > boundX) {
          b.x = boundX - b.r;
          b.vx *= -0.55;
        }
        if (b.y - b.r < -boundY) {
          b.y = -boundY + b.r;
          b.vy *= -0.45;
        } else if (b.y + b.r > boundY) {
          b.y = boundY - b.r;
          b.vy *= -0.45;
        }
      }

      // sphere-sphere collisions (a few iterations)
      for (let iter = 0; iter < 3; iter++) {
        for (let i = 0; i < COUNT; i++) {
          for (let j = i + 1; j < COUNT; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
            const minDist = a.r + b.r;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;
              const dvx = b.vx - a.vx;
              const dvy = b.vy - a.vy;
              const vn = dvx * nx + dvy * ny;
              if (vn < 0) {
                const impulse = vn * 0.5;
                a.vx += impulse * nx;
                a.vy += impulse * ny;
                b.vx -= impulse * nx;
                b.vy -= impulse * ny;
              }
            }
          }
        }
      }

      for (let i = 0; i < COUNT; i++) {
        const b = balls[i];
        dummy.position.set(b.x, b.y, 0);
        dummy.scale.setScalar(b.r);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const onVis = () => {
      running = document.visibilityState === "visible";
      if (running) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="contact"
      ref={wrapRef}
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#050505]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 h-full w-full touch-none"
        aria-hidden
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,5,0.5)_100%)]"
      />

      <div className="pointer-events-none relative z-[2] flex min-h-[100svh] flex-col items-center justify-between px-6 py-16 md:py-20">
        <div className="-translate-y-[2cm] flex flex-1 flex-col items-center justify-center text-center">
          <h2 className="font-display text-[clamp(2.2rem,6vw,4rem)] tracking-[0.12em] text-primary uppercase">
            Get in Touch
          </h2>
          <nav
            aria-label="Contact links"
            className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-5"
          >
            <CapsulePill
              href={email}
              selected={activeCapsule === "email"}
              onSelectedChange={() => setActiveCapsule("email")}
              className="invite text-[12px] tracking-[0.18em] md:text-[13px]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
              Email
            </CapsulePill>
            <CapsulePill
              href="/resume.pdf"
              download="Xu-Yi-Resume.pdf"
              selected={activeCapsule === "resume"}
              onSelectedChange={() => setActiveCapsule("resume")}
              className="invite text-[12px] tracking-[0.18em] md:text-[13px]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
              Resume
            </CapsulePill>
          </nav>
        </div>

        <div className="pb-2 text-center">
          <p className="font-script text-3xl text-[#EE984B] md:text-4xl">Xu Yi</p>
          <p className="mt-3 text-[11px] tracking-[0.16em] text-secondary/55">
            © {new Date().getFullYear()} · Finding myself in what I build.
          </p>
        </div>
      </div>
    </section>
  );
}
