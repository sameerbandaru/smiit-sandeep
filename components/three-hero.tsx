'use client'

import React, { useRef, useEffect, useState } from "react";

// Extend Window to allow THREE global from CDN
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    THREE: any;
  }
}

// --- Particle Wave 3D Scroll Hero Component ---
export default function ThreeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [threeLoaded, setThreeLoaded] = useState(false);

  // Dynamically load Three.js from CDN
  useEffect(() => {
    if (window.THREE) {
      setThreeLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.async = true;
    script.onload = () => setThreeLoaded(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!threeLoaded || !canvasRef.current) return;

    const THREE = window.THREE;
    const canvas = canvasRef.current;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.015);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.set(0, 15, 30);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Grid Construction Parameters for Particle Matrix
    const SEPARATION = 2, AMOUNTX = 45, AMOUNTY = 45;
    const numParticles = AMOUNTX * AMOUNTY;

    const positions = new Float32Array(numParticles * 3);
    const scales = new Float32Array(numParticles);

    let i = 0, j = 0;
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        positions[i] = ix * SEPARATION - ((AMOUNTX * SEPARATION) / 2);
        positions[i + 1] = 0;
        positions[i + 2] = iy * SEPARATION - ((AMOUNTY * SEPARATION) / 2);
        i += 3;
        scales[j] = 1;
        j++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

    // Generate a circular texture programmatically
    const circleCanvas = document.createElement("canvas");
    circleCanvas.width = 64;
    circleCanvas.height = 64;
    const context = circleCanvas.getContext("2d")!;
    context.beginPath();
    context.arc(32, 32, 32, 0, 2 * Math.PI, false);
    context.fillStyle = "#ffffff";
    context.fill();
    const circleTexture = new THREE.CanvasTexture(circleCanvas);

    const material = new THREE.PointsMaterial({
      color: 0xFFC700,
      size: 0.35,
      map: circleTexture,
      transparent: true,
      opacity: 0.9,
      alphaTest: 0.1,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- Interaction & Scroll Setup ---
    let scrollY = 0;
    let targetScrollY = 0;
    let mouseX = 0, targetMouseX = 0;

    const updateScrollTarget = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        targetScrollY = Math.max(0, -rect.top);
      }
    };

    updateScrollTarget();
    scrollY = targetScrollY;

    const onScroll = () => { updateScrollTarget(); };
    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX - window.innerWidth / 2;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animFrameId: number;

    // --- Main Animation Loop ---
    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      scrollY += (targetScrollY - scrollY) * 0.08;
      mouseX += (targetMouseX - mouseX) * 0.05;

      const positionsArray = particles.geometry.attributes.position.array;
      let index = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          positionsArray[index + 1] =
            Math.sin((ix + time * 2) * 0.3) * 3.5 +
            Math.sin((iy + time * 1.5) * 0.5) * 3.5;
          positionsArray[index + 1] -= scrollY * 0.015;
          index += 3;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      camera.position.x += (mouseX * 0.05 - camera.position.x) * 0.05;
      camera.position.z = 30 + scrollY * 0.03;
      camera.position.y = 15 + scrollY * 0.02;
      camera.lookAt(0, -scrollY * 0.01, 0);

      const textElement = document.getElementById("hero-text-content");
      if (textElement) {
        const fade = Math.max(0, 1 - scrollY / 400);
        textElement.style.opacity = fade.toString();
        textElement.style.transform = `translateY(${scrollY * 0.4}px)`;
        textElement.style.pointerEvents = fade > 0.1 ? "auto" : "none";
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [threeLoaded]);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden">
      <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />

        <div
          id="hero-text-content"
          className="relative z-10 flex flex-col items-center justify-center -mt-16 px-6 pointer-events-auto will-change-transform"
        >
          <h1 className="text-5xl md:text-6xl lg:text-[64px] font-bold mb-4 tracking-tight text-white text-center">
            services
          </h1>
          <p className="text-slate-400 font-medium max-w-md text-center">
            Everything we do, in depth.
          </p>
        </div>

        {/* Top fade — blends into the section above */}
        <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent pointer-events-none z-10" />

        {/* Bottom fade — blends into the section below */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}
