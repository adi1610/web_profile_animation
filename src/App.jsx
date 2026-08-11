import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Loader } from '@react-three/drei';
import Scene from './components/3d/scenes/Scene';
import './styles/index.css';

export default function App() {
  return (
    <div className="app-container">
      
      {/* R3F Canvas Layer */}
      <Canvas shadows dpr={[1, 2]} className="webgl-canvas">
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <ambientLight intensity={0.5} />
        <directionalLight 
          castShadow 
          position={[5, 10, 5]} 
          intensity={1.5} 
          shadow-mapSize={[1024, 1024]}
        />
        <Environment preset="city" />

        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      
      <Loader />

      {/* Instruksi UI Layar Bawah (Tanpa Scroll) */}
      <div className="ui-overlay pointer-none">
        <div className="instruction-box">
          <p>✨ Eksplorasi Portofolio Berbasis 3D</p>
          <small>Hover dan klik objek terapung di layar lalu rasakan interaksinya.</small>
        </div>
      </div>

    </div>
  );
}
