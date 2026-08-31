import React, { useRef, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function CoreModel() {
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const coreRef = useRef();
  const groupRef = useRef();
  
  const targetCamPos = useRef(new THREE.Vector3(0, 0, 6.2));

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = t * 0.18;
      outerRingRef.current.rotation.y = t * 0.22;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = -t * 0.25;
      innerRingRef.current.rotation.z = t * 0.15;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3;
    }

    const mouseX = state.mouse.x * 0.6;
    const mouseY = state.mouse.y * 0.6;
    targetCamPos.current.set(mouseX, mouseY, 6.2);
    state.camera.position.lerp(targetCamPos.current, 1 - Math.exp(-4 * delta));
    state.camera.lookAt(0, 0, 0);
  });

  useLayoutEffect(() => {
    if (!groupRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#portfolio-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2.2,
          fastScrollEnd: true,
          preventOverlaps: true,
        },
      });

      tl.to(groupRef.current.position, {
        x: 2.0,
        y: -0.1,
        z: 0.5,
        ease: 'power1.inOut',
      }, 0)
      .to(groupRef.current.rotation, {
        x: 0.4,
        y: Math.PI * 0.8,
        z: 0.2,
        ease: 'power1.inOut',
      }, 0)

      .to(groupRef.current.position, {
        x: -2.3,
        y: 0.1,
        z: 0.8,
        ease: 'power1.inOut',
      }, 1)
      .to(groupRef.current.rotation, {
        x: -0.3,
        y: Math.PI * 1.8,
        z: -0.1,
        ease: 'power1.inOut',
      }, 1)

      .to(groupRef.current.position, {
        x: 2.2,
        y: -0.3,
        z: 0.4,
        ease: 'power1.inOut',
      }, 2)
      .to(groupRef.current.rotation, {
        x: Math.PI * 0.5,
        y: Math.PI * 2.6,
        z: 0.4,
        ease: 'power1.inOut',
      }, 2)

      .to(groupRef.current.position, {
        x: 0,
        y: 0.2,
        z: -2.4,
        ease: 'power2.out',
      }, 3)
      .to(groupRef.current.scale, {
        x: 0.8,
        y: 0.8,
        z: 0.8,
        ease: 'power2.out',
      }, 3);
    });

    return () => ctx.revert();
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.2, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.7, 0.03, 16, 120]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#4f46e5"
          emissiveIntensity={0.7}
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          wireframe
          color="#6366f1"
          emissive="#312e81"
          emissiveIntensity={0.4}
        />
      </mesh>

      <mesh ref={coreRef} scale={0.75}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#06b6d4"
          emissive="#0891b2"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.8}
          distort={0.35}
          speed={1.8}
        />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} color="#818cf8" />
        <pointLight position={[-10, -10, -5]} intensity={3} color="#06b6d4" />
        
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
          <CoreModel />
        </Float>

        <Sparkles count={60} scale={10} size={2} speed={0.25} color="#38bdf8" />
      </Canvas>
    </div>
  );
}