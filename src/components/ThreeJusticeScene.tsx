import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL backdrop depicting an architectural Scales of Justice
 * motif, concentric astrolabe rings, and luminous golden dust motes in a deep
 * emerald atmosphere. Responds smoothly to mouse parallax and scroll depth.
 */
export const ThreeJusticeScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x061510, 0.048);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 11.5);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xf6f3eb, 0.65);
      scene.add(ambientLight);

      const goldLight = new THREE.PointLight(0xe5c882, 2.4, 30);
      goldLight.position.set(4, 5, 6);
      scene.add(goldLight);

      const emeraldRimLight = new THREE.PointLight(0x1f6e52, 2.0, 28);
      emeraldRimLight.position.set(-6, -3, 4);
      scene.add(emeraldRimLight);

      // Master 3D Emblem Group (positioned slightly right on desktop for editorial balance)
      const emblemGroup = new THREE.Group();
      emblemGroup.position.set(width > 960 ? 2.4 : 0, 0, 0);
      scene.add(emblemGroup);

      const goldWireMat = new THREE.MeshStandardMaterial({
        color: 0xc8a253,
        metalness: 0.82,
        roughness: 0.26,
        emissive: 0x3b2c0c,
        emissiveIntensity: 0.35,
      });

      const softGoldMat = new THREE.MeshStandardMaterial({
        color: 0xe5c882,
        metalness: 0.75,
        roughness: 0.3,
        transparent: true,
        opacity: 0.78,
      });

      // 1. Central Constitutional Pillar / Plumb Axis
      const pillarGeo = new THREE.CylinderGeometry(0.055, 0.09, 4.4, 16);
      const pillarMesh = new THREE.Mesh(pillarGeo, goldWireMat);
      emblemGroup.add(pillarMesh);

      // Base pedestal rings
      const baseGeo1 = new THREE.CylinderGeometry(0.75, 0.92, 0.14, 32);
      const baseMesh1 = new THREE.Mesh(baseGeo1, goldWireMat);
      baseMesh1.position.y = -2.2;
      emblemGroup.add(baseMesh1);

      const baseGeo2 = new THREE.CylinderGeometry(0.45, 0.65, 0.16, 32);
      const baseMesh2 = new THREE.Mesh(baseGeo2, softGoldMat);
      baseMesh2.position.y = -2.04;
      emblemGroup.add(baseMesh2);

      // Top finial octahedron
      const finialGeo = new THREE.OctahedronGeometry(0.24, 0);
      const finialMesh = new THREE.Mesh(finialGeo, softGoldMat);
      finialMesh.position.y = 2.35;
      emblemGroup.add(finialMesh);

      // 2. Balance Beam & 3D Scales Pans
      const balanceGroup = new THREE.Group();
      balanceGroup.position.y = 1.65;
      emblemGroup.add(balanceGroup);

      const beamGeo = new THREE.CylinderGeometry(0.04, 0.04, 3.6, 16);
      beamGeo.rotateZ(Math.PI / 2);
      const beamMesh = new THREE.Mesh(beamGeo, goldWireMat);
      balanceGroup.add(beamMesh);

      const createScalePan = (xOffset: number) => {
        const panAssembly = new THREE.Group();
        panAssembly.position.set(xOffset, 0, 0);

        // Suspension cords (3 slender rods forming a cone)
        const cordGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.45, 8);
        for (let i = 0; i < 3; i++) {
          const angle = (i * Math.PI * 2) / 3;
          const cord = new THREE.Mesh(cordGeo, softGoldMat);
          cord.position.set(Math.cos(angle) * 0.25, -0.7, Math.sin(angle) * 0.25);
          cord.rotation.z = Math.cos(angle) * 0.34;
          cord.rotation.x = -Math.sin(angle) * 0.34;
          panAssembly.add(cord);
        }

        // Dish rim & bowl
        const rimGeo = new THREE.TorusGeometry(0.54, 0.028, 12, 36);
        rimGeo.rotateX(Math.PI / 2);
        const rim = new THREE.Mesh(rimGeo, goldWireMat);
        rim.position.y = -1.35;
        panAssembly.add(rim);

        const bowlGeo = new THREE.ConeGeometry(0.52, 0.24, 32, 1, true);
        bowlGeo.rotateX(Math.PI);
        const bowlMat = new THREE.MeshStandardMaterial({
          color: 0xc8a253,
          metalness: 0.7,
          roughness: 0.35,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.32,
        });
        const bowl = new THREE.Mesh(bowlGeo, bowlMat);
        bowl.position.y = -1.47;
        panAssembly.add(bowl);

        return panAssembly;
      };

      const leftPan = createScalePan(-1.68);
      const rightPan = createScalePan(1.68);
      balanceGroup.add(leftPan, rightPan);

      // 3. Concentric 3D Architectural Astrolabe Rings
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc8a253,
        transparent: true,
        opacity: 0.22,
        wireframe: true,
      });

      const outerRingGeo = new THREE.TorusGeometry(3.25, 0.014, 8, 96);
      const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
      outerRing.rotation.x = Math.PI * 0.36;
      outerRing.rotation.y = Math.PI * 0.14;
      emblemGroup.add(outerRing);

      const midRingGeo = new THREE.TorusGeometry(2.65, 0.012, 8, 84);
      const midRing = new THREE.Mesh(midRingGeo, ringMat);
      midRing.rotation.x = -Math.PI * 0.28;
      midRing.rotation.y = -Math.PI * 0.22;
      emblemGroup.add(midRing);

      // 4. Polyhedral Architectural Crystalline Cage (subtle background depth)
      const icosaGeo = new THREE.IcosahedronGeometry(3.9, 1);
      const icosaWire = new THREE.WireframeGeometry(icosaGeo);
      const icosaLineMat = new THREE.LineBasicMaterial({
        color: 0xc8a253,
        transparent: true,
        opacity: 0.08,
      });
      const icosaMesh = new THREE.LineSegments(icosaWire, icosaLineMat);
      emblemGroup.add(icosaMesh);

      // 5. Floating Golden Particle Field
      const particleCount = 260;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 22;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xe5c882,
        size: 0.048,
        transparent: true,
        opacity: 0.55,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Pointer & Scroll State
      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;
      let scrollRatio = 0;

      const handlePointerMove = (e: PointerEvent) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleScroll = () => {
        scrollRatio = Math.min(window.scrollY / (window.innerHeight * 1.2), 1);
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        emblemGroup.position.x = w > 960 ? 2.4 : 0;
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        // Smooth damping for mouse parallax
        currentMouseX += (targetMouseX - currentMouseX) * 0.045;
        currentMouseY += (targetMouseY - currentMouseY) * 0.045;

        // Gentle architectural rotation & balance sway
        emblemGroup.rotation.y = elapsed * 0.16 + currentMouseX * 0.32;
        emblemGroup.rotation.x = currentMouseY * 0.14 + scrollRatio * 0.25;
        emblemGroup.position.y = Math.sin(elapsed * 0.8) * 0.12 - scrollRatio * 1.1;

        const tiltAngle = Math.sin(elapsed * 0.95) * 0.065;
        balanceGroup.rotation.z = tiltAngle;
        leftPan.rotation.z = -tiltAngle;
        rightPan.rotation.z = -tiltAngle;

        finialMesh.rotation.y = elapsed * 0.55;
        outerRing.rotation.z = elapsed * 0.1;
        midRing.rotation.z = -elapsed * 0.14;
        icosaMesh.rotation.y = -elapsed * 0.05;

        particles.rotation.y = elapsed * 0.02 + currentMouseX * 0.06;
        particles.rotation.x = currentMouseY * 0.04;

        camera.position.z = 11.5 + scrollRatio * 2.4;
        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
        if (renderer && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
          renderer.dispose();
        }
      };
    } catch {
      // Fallback gracefully if WebGL context is unavailable
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  );
};
