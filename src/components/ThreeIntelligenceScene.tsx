import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

interface ThreeIntelligenceSceneProps {
  className?: string;
  interactive?: boolean;
}

export const ThreeIntelligenceScene: React.FC<ThreeIntelligenceSceneProps> = ({ 
  className = 'w-full h-full min-h-[220px]',
  interactive = true 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isVisible = true;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 220;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Color palette based on theme
    const primaryColor = isDark ? 0x818cf8 : 0x4f46e5;
    const secondaryColor = isDark ? 0x38bdf8 : 0x0ea5e9;
    const accentColor = isDark ? 0x34d399 : 0x10b981;
    const amberColor = isDark ? 0xfbbf24 : 0xf59e0b;
    const nodeColor = isDark ? 0xc084fc : 0x9333ea;
    const lineColor = isDark ? 0x475569 : 0xcbd5e1;

    // Core Group
    const group = new THREE.Group();
    scene.add(group);

    // Center Node (AI Brain / Intelligence Engine)
    const centerGeometry = new THREE.IcosahedronGeometry(2.2, 2);
    const centerMaterial = new THREE.MeshStandardMaterial({
      color: primaryColor,
      roughness: 0.2,
      metalness: 0.6,
      wireframe: false,
      transparent: true,
      opacity: 0.85
    });
    const centerMesh = new THREE.Mesh(centerGeometry, centerMaterial);
    group.add(centerMesh);

    // Outer Wireframe Ring
    const ringGeometry = new THREE.TorusGeometry(5.2, 0.04, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({ 
      color: secondaryColor,
      transparent: true,
      opacity: isDark ? 0.6 : 0.4
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.rotation.x = Math.PI / 3;
    group.add(ringMesh);

    const ring2Mesh = new THREE.Mesh(
      new THREE.TorusGeometry(6.4, 0.03, 16, 100),
      new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: isDark ? 0.4 : 0.25 })
    );
    ring2Mesh.rotation.y = Math.PI / 4;
    group.add(ring2Mesh);

    // Satellites / Dimension Nodes (Customer, Product, Order, Prediction, Logistics)
    const nodesConfig = [
      { color: accentColor, radius: 0.8, pos: [4.2, 2.0, 1.2], speed: 0.008, offset: 0 },
      { color: secondaryColor, radius: 0.7, pos: [-4.0, 2.2, -1.0], speed: 0.01, offset: 1.5 },
      { color: amberColor, radius: 0.75, pos: [3.5, -2.5, -1.5], speed: 0.009, offset: 3.0 },
      { color: nodeColor, radius: 0.85, pos: [-3.8, -2.0, 1.0], speed: 0.007, offset: 4.5 },
      { color: primaryColor, radius: 0.65, pos: [0, 4.2, -1.2], speed: 0.011, offset: 5.5 }
    ];

    const nodeMeshes: THREE.Mesh[] = [];
    const connectionLines: THREE.Line[] = [];

    nodesConfig.forEach((cfg) => {
      const geom = new THREE.SphereGeometry(cfg.radius, 24, 24);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.3,
        metalness: 0.5,
        transparent: true,
        opacity: 0.9
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      group.add(mesh);
      nodeMeshes.push(mesh);

      // Connection Line to Center
      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2])
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: lineColor,
        transparent: true,
        opacity: isDark ? 0.35 : 0.25
      });
      const line = new THREE.Line(lineGeom, lineMat);
      group.add(line);
      connectionLines.push(line);
    });

    // Particle Cloud (Data Dust)
    const particleCount = 45;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 16;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: primaryColor,
      size: 0.15,
      transparent: true,
      opacity: isDark ? 0.5 : 0.35
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.8 : 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, isDark ? 1.0 : 1.4);
    dirLight1.position.set(10, 15, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(primaryColor, 0.6);
    dirLight2.position.set(-10, -10, -10);
    scene.add(dirLight2);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      targetX = (x / rect.width) * 0.8;
      targetY = (y / rect.height) * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Visibility Observer to pause animation when off-screen
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    visibilityObserver.observe(container);

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      if (!prefersReducedMotion) {
        group.rotation.y = elapsedTime * 0.15 + mouseX * 0.5;
        group.rotation.x = Math.sin(elapsedTime * 0.2) * 0.1 + mouseY * 0.4;
        
        centerMesh.rotation.y += 0.005;
        centerMesh.rotation.x += 0.003;
        ringMesh.rotation.z += 0.002;
        ring2Mesh.rotation.z -= 0.003;

        // Animate satellite nodes gently
        nodeMeshes.forEach((mesh, idx) => {
          const cfg = nodesConfig[idx];
          const angle = elapsedTime * cfg.speed * 8 + cfg.offset;
          const radius = 4.2 + Math.sin(elapsedTime * 0.5 + idx) * 0.3;
          mesh.position.x = Math.cos(angle) * radius;
          mesh.position.y = Math.sin(angle) * (radius * 0.6) + Math.sin(elapsedTime + idx) * 0.4;
          mesh.position.z = Math.sin(angle) * (radius * 0.4);

          // Update connection line
          const line = connectionLines[idx];
          if (line) {
            const posAttr = line.geometry.attributes.position as THREE.BufferAttribute;
            posAttr.setXYZ(1, mesh.position.x, mesh.position.y, mesh.position.z);
            posAttr.needsUpdate = true;
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      renderer.dispose();
      centerGeometry.dispose();
      centerMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark, interactive]);

  return (
    <div 
      ref={containerRef} 
      className={`relative overflow-hidden pointer-events-auto ${className}`}
      aria-label="3D Commerce Intelligence Visualization"
    />
  );
};
