import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

const PAGE_W = 2.05;
const PAGE_H = 2.9;
const PAGE_D = 0.014;

function Sheet({ frontMap, backMap, index, current, total, dragProgress }) {
  const pivot = useRef();

  useFrame((_, dt) => {
    if (!pivot.current) return;
    let angle = index < current ? -Math.PI : 0;
    if (index === current) {
      angle = THREE.MathUtils.clamp(dragProgress.current, -Math.PI, 0);
    }
    pivot.current.rotation.y = THREE.MathUtils.damp(
      pivot.current.rotation.y,
      angle,
      14,
      dt
    );
    pivot.current.position.z = (total - index) * 0.005;
  });

  return (
    <group ref={pivot} position={[-PAGE_W / 2, 0, (total - index) * 0.005]}>
      <mesh position={[PAGE_W / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[PAGE_W, PAGE_H, PAGE_D]} />
        <meshStandardMaterial attach="material-0" color="#d8d2c6" />
        <meshStandardMaterial attach="material-1" color="#cfc8ba" />
        <meshStandardMaterial attach="material-2" color="#ebe4d6" />
        <meshStandardMaterial attach="material-3" color="#ebe4d6" />
        <meshStandardMaterial attach="material-4" map={frontMap} roughness={0.9} metalness={0} />
        <meshStandardMaterial attach="material-5" map={backMap} roughness={0.9} metalness={0} />
      </mesh>
    </group>
  );
}

function BookScene({ textures, current, dragProgress }) {
  const group = useRef();

  useEffect(() => {
    if (!group.current) return;
    gsap.fromTo(
      group.current.position,
      { y: -3.2, z: -1.5 },
      { y: 0, z: 0, duration: 1.15, ease: 'power3.out' }
    );
    gsap.fromTo(
      group.current.rotation,
      { x: 0.45, y: -0.85 },
      { x: 0.06, y: -0.16, duration: 1.15, ease: 'power3.out' }
    );
  }, []);

  return (
    <group ref={group} position={[0.2, 0, 0]} rotation={[0.06, -0.16, 0]}>
      {textures.map((tex, i) => (
        <Sheet
          key={i}
          index={i}
          current={current}
          total={textures.length}
          frontMap={tex.front}
          backMap={tex.back}
          dragProgress={dragProgress}
        />
      ))}
    </group>
  );
}

function TextureBook({ canvases, current, dragProgress }) {
  const maps = useMemo(() => {
    return canvases.map((c) => {
      const front = new THREE.CanvasTexture(c);
      front.colorSpace = THREE.SRGBColorSpace;
      front.anisotropy = 8;
      front.needsUpdate = true;

      const backCanvas = document.createElement('canvas');
      backCanvas.width = 8;
      backCanvas.height = 8;
      const ctx = backCanvas.getContext('2d');
      ctx.fillStyle = '#E8E0D2';
      ctx.fillRect(0, 0, 8, 8);
      const back = new THREE.CanvasTexture(backCanvas);
      back.colorSpace = THREE.SRGBColorSpace;
      return { front, back };
    });
  }, [canvases]);

  useEffect(
    () => () => {
      maps.forEach(({ front, back }) => {
        front.dispose();
        back.dispose();
      });
    },
    [maps]
  );

  return <BookScene textures={maps} current={current} dragProgress={dragProgress} />;
}

export default function FlipBook({ canvases, current, dragProgress }) {
  if (!canvases?.length) return null;

  return (
    <Canvas
      className="comic-book-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 6.4], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%', touchAction: 'none' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#ffffff', 1);
      }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[5, 7, 4]} intensity={1.05} />
      <directionalLight position={[-4, 2, 3]} intensity={0.4} />
      <TextureBook canvases={canvases} current={current} dragProgress={dragProgress} />
    </Canvas>
  );
}
