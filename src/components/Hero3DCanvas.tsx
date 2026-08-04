import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  onCanvasLoaded?: () => void;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ onCanvasLoaded }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090909, 0.035);

    // 2. Camera Setup
    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.5);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    currentMount.appendChild(renderer.domElement);

    // 4. Lights - Luxury Fashion Showroom Lighting
    const ambientLight = new THREE.AmbientLight(0xfff0f5, 0.8);
    scene.add(ambientLight);

    // Moving Spotlight 1 - Rose Gold
    const spotLight1 = new THREE.SpotLight(0xB76E79, 12);
    spotLight1.position.set(3, 5, 4);
    spotLight1.angle = Math.PI / 4;
    spotLight1.penumbra = 0.8;
    spotLight1.castShadow = true;
    scene.add(spotLight1);

    // Spotlight 2 - Gold Fill
    const spotLight2 = new THREE.SpotLight(0xCFAF5A, 8);
    spotLight2.position.set(-3, 4, 3);
    spotLight2.angle = Math.PI / 3;
    spotLight2.penumbra = 0.9;
    scene.add(spotLight2);

    // Rim Light - Soft Pink
    const rimLight = new THREE.DirectionalLight(0xF8D9E0, 3);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);

    // 5. Build Couture Mannequin & Evening Gown Procedural 3D Mesh
    const mannequinGroup = new THREE.Group();

    // Materials
    const roseGoldSilk = new THREE.MeshPhysicalMaterial({
      color: 0xB76E79,
      metalness: 0.35,
      roughness: 0.25,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      sheen: 0.5,
      sheenColor: new THREE.Color(0xF8D9E0),
    });

    const goldAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xCFAF5A,
      metalness: 0.85,
      roughness: 0.2,
    });

    const mannequinSkinMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1f,
      metalness: 0.1,
      roughness: 0.3,
      clearcoat: 0.5,
    });

    // Mannequin Head & Neck
    const headGeo = new THREE.SphereGeometry(0.24, 32, 32);
    headGeo.scale(1, 1.3, 0.9);
    const head = new THREE.Mesh(headGeo, mannequinSkinMaterial);
    head.position.y = 1.8;
    mannequinGroup.add(head);

    const neckGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.3, 32);
    const neck = new THREE.Mesh(neckGeo, mannequinSkinMaterial);
    neck.position.y = 1.48;
    mannequinGroup.add(neck);

    // Shoulders & Torso
    const torsoGeo = new THREE.CylinderGeometry(0.28, 0.18, 0.7, 32);
    const torso = new THREE.Mesh(torsoGeo, mannequinSkinMaterial);
    torso.position.y = 1.1;
    mannequinGroup.add(torso);

    // Gold Choker Necklace
    const chokerGeo = new THREE.TorusGeometry(0.12, 0.02, 16, 32);
    const choker = new THREE.Mesh(chokerGeo, goldAccentMaterial);
    choker.rotation.x = Math.PI / 2;
    choker.position.y = 1.42;
    mannequinGroup.add(choker);

    // Luxurious Flowing Evening Gown Corset Top
    const corsetGeo = new THREE.CylinderGeometry(0.3, 0.22, 0.5, 32);
    const corset = new THREE.Mesh(corsetGeo, roseGoldSilk);
    corset.position.y = 1.05;
    corset.castShadow = true;
    mannequinGroup.add(corset);

    // Flowing Gown Skirt - Sculpted Flared Cone
    const skirtGeo = new THREE.ConeGeometry(1.15, 1.8, 48, 1, true);
    const skirt = new THREE.Mesh(skirtGeo, roseGoldSilk);
    skirt.position.y = -0.1;
    skirt.castShadow = true;
    skirt.receiveShadow = true;
    mannequinGroup.add(skirt);

    // Inner Skirt layer for depth
    const innerSkirtGeo = new THREE.ConeGeometry(0.9, 1.7, 32, 1, true);
    const innerSkirt = new THREE.Mesh(innerSkirtGeo, goldAccentMaterial);
    innerSkirt.position.y = -0.05;
    mannequinGroup.add(innerSkirt);

    // Pedestal Base (Luxury Showroom Display)
    const baseGeo = new THREE.CylinderGeometry(1.4, 1.5, 0.15, 48);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      metalness: 0.9,
      roughness: 0.1,
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -1.05;
    base.receiveShadow = true;
    mannequinGroup.add(base);

    // Gold Trim Ring around Base
    const ringGeo = new THREE.TorusGeometry(1.42, 0.02, 16, 64);
    const ring = new THREE.Mesh(ringGeo, goldAccentMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.98;
    mannequinGroup.add(ring);

    scene.add(mannequinGroup);

    // 6. Floating Surroundings (Lipstick, Makeup Brushes, Floating Butterflies & Sparkles)
    const isMobile = window.innerWidth < 768;
    const floatingGroup = new THREE.Group();

    // Floating Lipsticks & Cosmetics
    const lipstickMat = new THREE.MeshStandardMaterial({ color: 0xB76E79, metalness: 0.8, roughness: 0.2 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xCFAF5A, metalness: 0.9, roughness: 0.1 });

    const itemCount = isMobile ? 4 : 8;
    const floatingItems: { mesh: THREE.Group; speed: number; rotSpeed: number; initialY: number }[] = [];

    for (let i = 0; i < itemCount; i++) {
      const item = new THREE.Group();

      // Lipstick Tube
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 16), capMat);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.1, 16), lipstickMat);
      tip.position.y = 0.12;
      item.add(tube);
      item.add(tip);

      const angle = (i / itemCount) * Math.PI * 2;
      const radius = 2.2 + Math.random() * 0.8;
      item.position.x = Math.cos(angle) * radius;
      item.position.z = Math.sin(angle) * radius;
      const initialY = 0.2 + (Math.random() - 0.5) * 1.5;
      item.position.y = initialY;

      floatingGroup.add(item);
      floatingItems.push({
        mesh: item,
        speed: 0.5 + Math.random() * 0.8,
        rotSpeed: 0.01 + Math.random() * 0.02,
        initialY,
      });
    }

    scene.add(floatingGroup);

    // 7. Sparkle Particle System (Floating Dust / Magic Sparkles)
    const particleCount = isMobile ? 120 : 350;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8 + 1;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10;
      particleScales[i / 3] = Math.random() * 0.04 + 0.01;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xF8D9E0,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 8. Mouse Movement Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 9. Resize Listener
    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth || window.innerWidth;
      const h = currentMount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera parallax
      targetX += (mouseX - targetX) * 0.05;
      targetY += (-mouseY - targetY) * 0.05;

      camera.position.x = targetX * 1.5;
      camera.position.y = 1.2 + targetY * 0.8;
      camera.lookAt(0, 0.8, 0);

      // Rotate centerpiece mannequin gracefully
      mannequinGroup.rotation.y = elapsedTime * 0.25;

      // Animate spotlights
      spotLight1.position.x = Math.sin(elapsedTime * 0.8) * 4;
      spotLight1.position.z = Math.cos(elapsedTime * 0.8) * 4;

      // Animate floating items
      floatingItems.forEach((item, idx) => {
        item.mesh.position.y = item.initialY + Math.sin(elapsedTime * item.speed + idx) * 0.18;
        item.mesh.rotation.x += item.rotSpeed;
        item.mesh.rotation.y += item.rotSpeed * 1.2;
      });

      // Animate sparkle particles
      particles.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();
    if (onCanvasLoaded) onCanvasLoaded();

    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }

      renderer.dispose();
      headGeo.dispose();
      torsoGeo.dispose();
      corsetGeo.dispose();
      skirtGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [onCanvasLoaded]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 z-10 w-full h-full pointer-events-none md:pointer-events-auto" />

      {/* Fallback / Background Luxury Atmosphere Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/40 via-[#090909]/70 to-[#090909]">
        <img
          src="/src/assets/images/studio_vanity_mirror_1785854674947.jpg"
          alt="Luxury Studio Vanity Ambient Background"
          className="w-full h-full object-cover opacity-25 filter blur-[2px]"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Radial Glow highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#B76E79]/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-10 w-[350px] h-[350px] bg-[#CFAF5A]/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};
