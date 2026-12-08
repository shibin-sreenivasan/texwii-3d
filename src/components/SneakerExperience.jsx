import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowDownRight, Rotate3D } from 'lucide-react';

function Lace({ x, z, index }) {
  return <mesh position={[x, 0.12 + (index % 2) * 0.035, z]} rotation={[0, 0, index % 2 ? -0.18 : 0.18]} castShadow>
    <cylinderGeometry args={[0.018, 0.018, 0.42, 8]} />
    <meshStandardMaterial color={index % 3 === 0 ? '#F3293B' : '#E9E9E9'} roughness={0.62} />
  </mesh>;
}

function SneakerModel({ interactive }) {
  const shoe = useRef();
  const logoCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.95, -0.03, 0.59), new THREE.Vector3(-0.55, -0.25, 0.61),
    new THREE.Vector3(-0.08, -0.02, 0.62), new THREE.Vector3(0.38, 0.18, 0.61),
    new THREE.Vector3(0.76, 0.02, 0.6), new THREE.Vector3(1.05, -0.18, 0.57),
  ]), []);
  useFrame((state, delta) => {
    if (!shoe.current) return;
    if (interactive) shoe.current.rotation.y += delta * 0.16;
    shoe.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.55) * 0.025;
  });
  return <group ref={shoe} rotation={[0.08, -0.3, -0.08]} scale={1.04}>
    {/* Sculpted sole and upper: a lightweight procedural 3D fallback that needs no external model. */}
    <mesh position={[0, -0.48, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.55, 0.28, 1.08, 8, 2, 2]} />
      <meshStandardMaterial color="#E7E7E7" roughness={0.42} metalness={0.08} />
    </mesh>
    <mesh position={[0, -0.63, 0]} castShadow>
      <boxGeometry args={[3.48, 0.08, 1.09, 8, 1, 2]} />
      <meshStandardMaterial color="#F3293B" roughness={0.54} />
    </mesh>
    <mesh position={[-0.16, -0.16, 0]} scale={[1.48, 0.52, 0.49]} castShadow>
      <sphereGeometry args={[1, 48, 32]} />
      <meshStandardMaterial color="#151619" roughness={0.5} metalness={0.12} />
    </mesh>
    <mesh position={[0.96, -0.2, 0]} scale={[0.78, 0.34, 0.49]} castShadow>
      <sphereGeometry args={[1, 40, 28]} />
      <meshStandardMaterial color="#BFC1C5" roughness={0.45} />
    </mesh>
    <mesh position={[1.22, -0.24, 0.015]} scale={[0.43, 0.23, 0.48]} castShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color="#F3293B" roughness={0.48} />
    </mesh>
    <mesh position={[-1.08, -0.02, 0]} scale={[0.48, 0.72, 0.49]} castShadow>
      <sphereGeometry args={[1, 36, 28]} />
      <meshStandardMaterial color="#B91F2E" roughness={0.48} />
    </mesh>
    <mesh position={[-0.92, 0.38, 0]} scale={[0.48, 0.2, 0.46]} castShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color="#090A0C" roughness={0.72} />
    </mesh>
    <mesh position={[0.1, 0.13, 0]} rotation={[0, 0, -0.08]} castShadow>
      <boxGeometry args={[1.05, 0.16, 0.66]} />
      <meshStandardMaterial color="#17181B" roughness={0.62} />
    </mesh>
    {/* Silver side mark */}
    <mesh position={[-0.1, -0.08, 0.53]} rotation={[0, 0, -0.22]}>
      <tubeGeometry args={[logoCurve, 48, 0.075, 10, false]} />
      <meshStandardMaterial color="#C5C7CC" metalness={0.32} roughness={0.3} />
    </mesh>
    {Array.from({ length: 6 }, (_, i) => <Lace key={i} x={-0.42 + i * 0.18} z={0.13 + (i % 2) * 0.02} index={i} />)}
    <mesh position={[0.03, 0.25, 0.02]} rotation={[0, 0, -0.1]}>
      <boxGeometry args={[0.72, 0.035, 0.11]} />
      <meshStandardMaterial color="#C5C7CC" roughness={0.45} />
    </mesh>
  </group>;
}

function LoadingFallback() {
  return <Html center><div className="sneaker-canvas-fallback">LOADING 3D OBJECT…</div></Html>;
}

export default function SneakerExperience() {
  const [interactive, setInteractive] = useState(true);
  const [showHint, setShowHint] = useState(true);
  return <section className="sneaker-experience section-pad" id="experience">
    <div className="sneaker-experience-inner wrap">
      <div className="experience-copy reveal">
        <div className="eyebrow"><span /> TEXWII LAB / 001</div>
        <h2>MADE TO<br />MOVE <em>DIFFERENT.</em></h2>
        <p>A closer look at the details. Rotate the silhouette, explore the lighting, and get a feel for the pair before it hits your rotation.</p>
        <div className="experience-specs">
          <div><span>01</span><b>SCULPTED FORM</b></div>
          <div><span>02</span><b>REDLINE DETAILS</b></div>
          <div><span>03</span><b>360° VIEW</b></div>
        </div>
        <a href="#shop" className="experience-link">FIND YOUR PAIR <ArrowDownRight size={16}/></a>
      </div>
      <div className="experience-stage reveal">
        <div className="stage-topline"><span>INTERACTIVE OBJECT / 001</span><span>BLACK · RED · SILVER</span></div>
        <div className="stage-glow" />
        <div className="stage-canvas-wrap">
          <Canvas shadows dpr={[1, 1.6]} camera={{ position: [3.6, 2.2, 5.4], fov: 36 }} gl={{ antialias: true, alpha: true }}>
            <Suspense fallback={<LoadingFallback />}>
              <ambientLight intensity={1.15} />
              <spotLight position={[4, 6, 5]} intensity={75} angle={0.45} penumbra={1} castShadow color="#FFFFFF" />
              <pointLight position={[-4, 1, -2]} intensity={28} color="#F3293B" />
              <pointLight position={[1, -1, 4]} intensity={12} color="#C5C7CC" />
              <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}>
                <SneakerModel interactive={interactive} />
              </Float>
              <ContactShadows position={[0, -1.35, 0]} opacity={0.55} scale={6} blur={2.5} far={3} />
              <Environment preset="city" />
              <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.1} maxPolarAngle={Math.PI / 1.8} rotateSpeed={0.65} />
            </Suspense>
          </Canvas>
        </div>
        <div className="stage-bottomline">
          <span><i /> LIVE 3D VIEW</span>
          <button onClick={() => { setInteractive(v => !v); setShowHint(false); }}><Rotate3D size={15}/>{interactive ? 'PAUSE AUTO ROTATION' : 'RESUME AUTO ROTATION'}</button>
        </div>
        {showHint && <div className="stage-hint">DRAG TO ROTATE <span>↗</span></div>}
      </div>
    </div>
  </section>;
}
