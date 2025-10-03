import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeOverlayProps {
  pageType: 'home' | 'about' | 'portfolio' | 'blog' | 'blogPost' | 'contact' | 'services' | 'projectPage';
}

export default function ThreeOverlay({ pageType }: ThreeOverlayProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // Page-specific animations
    let particles: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.PointsMaterial | null = null;

    switch (pageType) {
      case 'home':
        // Floating particles with connection lines
        geometry = new THREE.BufferGeometry();
        const particleCount = 100;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
          positions[i] = (Math.random() - 0.5) * 20;
          positions[i + 1] = (Math.random() - 0.5) * 20;
          positions[i + 2] = (Math.random() - 0.5) * 20;

          colors[i] = Math.random() * 0.5 + 0.5;
          colors[i + 1] = Math.random() * 0.5 + 0.5;
          colors[i + 2] = 1;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        material = new THREE.PointsMaterial({
          size: 0.05,
          vertexColors: true,
          transparent: true,
          opacity: 0.8,
        });

        particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Connection lines
        const lineGeometry = new THREE.BufferGeometry();
        const linePositions: number[] = [];

        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const distance = Math.sqrt(
              Math.pow(positions[i * 3] - positions[j * 3], 2) +
              Math.pow(positions[i * 3 + 1] - positions[j * 3 + 1], 2) +
              Math.pow(positions[i * 3 + 2] - positions[j * 3 + 2], 2)
            );

            if (distance < 3) {
              linePositions.push(
                positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
              );
            }
          }
        }

        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        const lineMaterial = new THREE.LineBasicMaterial({ 
          color: 0x4f46e5, 
          transparent: true, 
          opacity: 0.3 
        });
        const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(lines);
        break;

      case 'portfolio':
        // Rotating geometric shapes
        const shapes = new THREE.Group();
        
        // Cube
        const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
        const cubeMaterial = new THREE.MeshBasicMaterial({ 
          color: 0x10b981, 
          wireframe: true,
          transparent: true,
          opacity: 0.6
        });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cube.position.set(-2, 0, 0);
        shapes.add(cube);

        // Sphere
        const sphereGeometry = new THREE.SphereGeometry(0.8, 16, 16);
        const sphereMaterial = new THREE.MeshBasicMaterial({ 
          color: 0x3b82f6, 
          wireframe: true,
          transparent: true,
          opacity: 0.6
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.set(0, 0, 0);
        shapes.add(sphere);

        // Torus
        const torusGeometry = new THREE.TorusGeometry(0.6, 0.2, 8, 16);
        const torusMaterial = new THREE.MeshBasicMaterial({ 
          color: 0x8b5cf6, 
          wireframe: true,
          transparent: true,
          opacity: 0.6
        });
        const torus = new THREE.Mesh(torusGeometry, torusMaterial);
        torus.position.set(2, 0, 0);
        shapes.add(torus);

        scene.add(shapes);

        // Animation for shapes
        const animateShapes = () => {
          cube.rotation.x += 0.01;
          cube.rotation.y += 0.01;
          
          sphere.rotation.x += 0.005;
          sphere.rotation.z += 0.01;
          
          torus.rotation.x += 0.01;
          torus.rotation.y += 0.005;
        };

        // Store animation function
        (scene as any).animateShapes = animateShapes;
        break;

      case 'blog':
        // Floating text-like particles
        geometry = new THREE.BufferGeometry();
        const blogParticleCount = 50;
        const blogPositions = new Float32Array(blogParticleCount * 3);
        const blogSizes = new Float32Array(blogParticleCount);

        for (let i = 0; i < blogParticleCount; i++) {
          blogPositions[i * 3] = (Math.random() - 0.5) * 15;
          blogPositions[i * 3 + 1] = (Math.random() - 0.5) * 15;
          blogPositions[i * 3 + 2] = (Math.random() - 0.5) * 15;
          blogSizes[i] = Math.random() * 0.1 + 0.05;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(blogPositions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(blogSizes, 1));

        material = new THREE.PointsMaterial({
          size: 0.1,
          color: 0xf59e0b,
          transparent: true,
          opacity: 0.7,
          sizeAttenuation: true,
        });

        particles = new THREE.Points(geometry, material);
        scene.add(particles);
        break;

      case 'contact':
        // Pulsing circles
        const circles = new THREE.Group();
        
        for (let i = 0; i < 5; i++) {
          const circleGeometry = new THREE.RingGeometry(0.5 + i * 0.3, 0.6 + i * 0.3, 32);
          const circleMaterial = new THREE.MeshBasicMaterial({
            color: 0xef4444,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3 - i * 0.05,
          });
          const circle = new THREE.Mesh(circleGeometry, circleMaterial);
          circles.add(circle);
        }

        scene.add(circles);

        // Animation for circles
        const animateCircles = () => {
          circles.children.forEach((circle, index) => {
            circle.rotation.z += 0.01 + index * 0.005;
            if (circle instanceof THREE.Mesh && circle.material instanceof THREE.MeshBasicMaterial) {
              circle.material.opacity = 
                0.3 - index * 0.05 + Math.sin(Date.now() * 0.001 + index) * 0.1;
            }
          });
        };

        (scene as any).animateCircles = animateCircles;
        break;

      case 'about':
        // DNA-like helix
        const helix = new THREE.Group();
        const helixPoints = 100;
        const helixGeometry = new THREE.BufferGeometry();
        const helixPositions = new Float32Array(helixPoints * 3);

        for (let i = 0; i < helixPoints; i++) {
          const t = i / helixPoints * Math.PI * 4;
          helixPositions[i * 3] = Math.cos(t) * 2;
          helixPositions[i * 3 + 1] = (i / helixPoints - 0.5) * 8;
          helixPositions[i * 3 + 2] = Math.sin(t) * 2;
        }

        helixGeometry.setAttribute('position', new THREE.BufferAttribute(helixPositions, 3));
        const helixMaterial = new THREE.LineBasicMaterial({ 
          color: 0x06b6d4,
          transparent: true,
          opacity: 0.6
        });
        const helixLine = new THREE.Line(helixGeometry, helixMaterial);
        helix.add(helixLine);

        scene.add(helix);

        // Animation for helix
        const animateHelix = () => {
          helix.rotation.y += 0.005;
        };

        (scene as any).animateHelix = animateHelix;
        break;

      case 'services':
        // Grid of squares
        const grid = new THREE.Group();
        
        for (let x = -3; x <= 3; x++) {
          for (let y = -3; y <= 3; y++) {
            const squareGeometry = new THREE.PlaneGeometry(0.5, 0.5);
            const squareMaterial = new THREE.MeshBasicMaterial({
              color: 0x10b981,
              transparent: true,
              opacity: 0.4,
              side: THREE.DoubleSide,
            });
            const square = new THREE.Mesh(squareGeometry, squareMaterial);
            square.position.set(x, y, 0);
            grid.add(square);
          }
        }

        scene.add(grid);

        // Animation for grid
        const animateGrid = () => {
          grid.children.forEach((square, index) => {
            square.rotation.z += 0.01;
            if (square instanceof THREE.Mesh && square.material instanceof THREE.MeshBasicMaterial) {
              square.material.opacity = 
                0.4 + Math.sin(Date.now() * 0.001 + index) * 0.2;
            }
          });
        };

        (scene as any).animateGrid = animateGrid;
        break;

      default:
        // Default: simple floating particles
        geometry = new THREE.BufferGeometry();
        const defaultParticleCount = 30;
        const defaultPositions = new Float32Array(defaultParticleCount * 3);

        for (let i = 0; i < defaultParticleCount * 3; i += 3) {
          defaultPositions[i] = (Math.random() - 0.5) * 10;
          defaultPositions[i + 1] = (Math.random() - 0.5) * 10;
          defaultPositions[i + 2] = (Math.random() - 0.5) * 10;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(defaultPositions, 3));
        material = new THREE.PointsMaterial({
          size: 0.1,
          color: 0x6b7280,
          transparent: true,
          opacity: 0.5,
        });

        particles = new THREE.Points(geometry, material);
        scene.add(particles);
        break;
    }

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      // Page-specific animations
      if ((scene as any).animateShapes) (scene as any).animateShapes();
      if ((scene as any).animateCircles) (scene as any).animateCircles();
      if ((scene as any).animateHelix) (scene as any).animateHelix();
      if ((scene as any).animateGrid) (scene as any).animateGrid();

      // Global particle animation
      if (particles) {
        particles.rotation.y += 0.001;
        particles.rotation.x += 0.0005;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
    };
  }, [pageType]);

  return (
    <div 
      ref={mountRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.3 }}
    />
  );
}