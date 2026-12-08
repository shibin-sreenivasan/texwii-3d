
import React, { Suspense, Component } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  Environment,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

const MODEL_URL = "/models/texwii-sneaker.glb";

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("TEXWII model error:", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="texwii-model-error">
          <span>3D MODEL UNAVAILABLE</span>
          <button onClick={() => window.location.reload()}>
            RETRY
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function SneakerModel() {
  const { scene } = useGLTF(MODEL_URL);

  return (
    <Center>
      <primitive object={scene} scale={6}/>
    </Center>
  );
}

function SneakerScene() {
  return (
    <>
      <ambientLight intensity={1.4} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={2.2}
      />

      <pointLight
        position={[-3, 2, -2]}
        color="#F3293B"
        intensity={12}
      />

      <Suspense fallback={null}>
        <SneakerModel />
        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        enableRotate
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.7}
        autoRotate={false}
      />
    </>
  );
}

export default function Texwii3D() {
  return (
    <section className="texwii-3d-section">
      <div className="texwii-3d-layout">
        {/* LEFT: Small interactive sneaker */}
        <div className="texwii-3d-visual">
          <div className="texwii-3d-index">DROP 001 / 360°</div>

          <ModelErrorBoundary>
            <Canvas
              camera={{ position: [0, 0.3, 5.5], fov: 38 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true }}
            >
              <color attach="background" args={["#080808"]} />
              <SneakerScene />
            </Canvas>
          </ModelErrorBoundary>

          <div className="texwii-3d-drag-hint">
            ↔ DRAG TO ROTATE
          </div>
        </div>

        {/* RIGHT: Product information */}
        <div className="texwii-3d-info">
          <div className="texwii-3d-eyebrow">
            <span className="texwii-red-dot" />
            TEXWII / 3D LAB
          </div>

          <h2>
            EVERY ANGLE.
            <br />
            <span>ALL ATTITUDE.</span>
          </h2>

          <p className="texwii-3d-description">
            Meet your next rotation. Explore the details,
            turn the sneaker, and find your angle.
          </p>

          <div className="texwii-3d-divider" />

          <div className="texwii-3d-specs">
            <div>
              <span>COLLECTION</span>
              <strong>DROP 001</strong>
            </div>

            <div>
              <span>EXPERIENCE</span>
              <strong>INTERACTIVE 3D</strong>
            </div>

            <div>
              <span>COLOURWAY</span>
              <strong>STREET CLASSIC</strong>
            </div>
          </div>

          <button
            className="texwii-3d-button"
            onClick={() =>
              document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            EXPLORE THE COLLECTION
            <span>↗</span>
          </button>

          <p className="texwii-3d-footnote">
            MOVE YOUR CURSOR OVER THE SHOE TO ROTATE
          </p>
        </div>
      </div>
    </section>
  );
}

useGLTF.preload(MODEL_URL);
