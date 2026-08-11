import React, { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { Text, Html } from '@react-three/drei';

const SHARD_COUNT = 30; 
const shardsLeftPos = Array.from({length: SHARD_COUNT}, () => [
  (Math.random() - 0.5) * 10,
  (Math.random() - 0.5) * 10,
  (Math.random() - 0.5) * 10
]);
const shardsRightPos = Array.from({length: SHARD_COUNT}, () => [
  (Math.random() - 0.5) * 10, 
  (Math.random() - 0.5) * 10, 
  (Math.random() - 0.5) * 10
]);

export default function Scene() {
  const mainGroup = useRef();
  
  // State Interaksi Klik
  const [leftClicked, setLeftClicked] = useState(false);
  const [rightClicked, setRightClicked] = useState(false);

  // Referensi Objek
  const obj1 = useRef();
  const obj1Top = useRef();
  const obj1Bottom = useRef();
  const textRef = useRef();

  const obj2 = useRef();
  const obj2Main = useRef();
  const obj2Shards = useRef();

  const obj3 = useRef();
  const obj3Main = useRef();
  const obj3Shards = useRef();



  // 2. Animasi Awal Web Dimuat (Hero & Idle Rotation)
  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // Animasi Bola Tengah Otomatis Terbuka (MainGroup masih di bawah layar, saat discroll dia sudah terbuka sempurna!)
      gsap.to(obj1Top.current.position, { y: 1.2, duration: 1.5, ease: 'power3.inOut', delay: 0.5 });
      gsap.to(obj1Bottom.current.position, { y: -1.2, duration: 1.5, ease: 'power3.inOut', delay: 0.5 });
      
      // Munculkan Teks
      gsap.to(textRef.current.scale, { x: 1, y: 1, z: 1, duration: 1.2, ease: 'back.out(1.5)', delay: 1.5 });

      // Putaran konstan untuk setiap objek jika tidak diintervensi (Harus kelipatan Math.PI * 2 agar tidak snap/getar)
      gsap.to(obj1.current.rotation, { y: Math.PI * 2, x: Math.PI * 2, duration: 25, repeat: -1, ease: 'linear' });
      gsap.to(obj2.current.rotation, { x: Math.PI * 2, y: Math.PI * 2, duration: 30, repeat: -1, ease: 'linear' });
      gsap.to(obj3.current.rotation, { z: -Math.PI * 2, x: -Math.PI * 2, duration: 35, repeat: -1, ease: 'linear' });

    });
    return () => ctx.revert();
  }, []);

  // 3. Efek Meledak Objek Kiri Berdasarkan Klik
  useEffect(() => {
    let ctx = gsap.context(() => {
      if (leftClicked) {
        // Objek utama hilang
        gsap.to(obj2Main.current.scale, { x: 0, y: 0, z: 0, duration: 0.4, ease: 'power2.in' });
        // Serpihan muncul & meledak
        gsap.to(obj2Shards.current.children.map(c => c.scale), { x: 1, y: 1, z: 1, duration: 0.2 });
        gsap.to(obj2Shards.current.children.map(c => c.position), {
          x: (i) => shardsLeftPos[i][0],
          y: (i) => shardsLeftPos[i][1],
          z: (i) => shardsLeftPos[i][2],
          duration: 1.2, ease: 'power3.out'
        });
        gsap.to(obj2Shards.current.children.map(c => c.rotation), {
          x: () => Math.random() * Math.PI * 8,
          y: () => Math.random() * Math.PI * 8,
          duration: 2, ease: 'power2.out'
        });
      } else {
        // Balik ke bentuk semula (Revert) yang lebih S-M-O-O-T-H
        gsap.to(obj2Shards.current.children.map(c => c.position), { 
           x: 0, y: 0, z: 0, 
           duration: 0.8, ease: 'power3.inOut' 
        });
        gsap.to(obj2Shards.current.children.map(c => c.rotation), { 
           x: 0, y: 0, 
           duration: 0.8, ease: 'power2.inOut' 
        });
        
        // Munculkan kembali objek utama ketika serpihan sudah kumpul di pusat
        gsap.to(obj2Main.current.scale, { 
           x: 1, y: 1, z: 1, 
           duration: 0.6, ease: 'power2.out', delay: 0.5 
        });
        
        // Sembunyikan serpihan tepat setelah objek utama menutupi
        gsap.to(obj2Shards.current.children.map(c => c.scale), { 
           x: 0, y: 0, z: 0, 
           duration: 0.2, delay: 0.6 
        });
      }
    });
    return () => ctx.revert();
  }, [leftClicked]);

  // 4. Efek Meledak Objek Kanan Berdasarkan Klik
  useEffect(() => {
    let ctx = gsap.context(() => {
      if (rightClicked) {
        gsap.to(obj3Main.current.scale, { x: 0, y: 0, z: 0, duration: 0.4, ease: 'power2.in' });
        
        gsap.to(obj3Shards.current.children.map(c => c.scale), { x: 1, y: 1, z: 1, duration: 0.2 });
        gsap.to(obj3Shards.current.children.map(c => c.position), {
          x: (i) => shardsRightPos[i][0],
          y: (i) => shardsRightPos[i][1],
          z: (i) => shardsRightPos[i][2],
          duration: 1.2, ease: 'power3.out'
        });
        gsap.to(obj3Shards.current.children.map(c => c.rotation), {
          x: () => Math.random() * Math.PI * 8,
          y: () => Math.random() * Math.PI * 8,
          duration: 2, ease: 'power2.out'
        });
      } else {
        // Balik ke bentuk semula (Revert) yang lebih S-M-O-O-T-H
        gsap.to(obj3Shards.current.children.map(c => c.position), { 
           x: 0, y: 0, z: 0, 
           duration: 0.8, ease: 'power3.inOut' 
        });
        gsap.to(obj3Shards.current.children.map(c => c.rotation), { 
           x: 0, y: 0, 
           duration: 0.8, ease: 'power2.inOut' 
        });
        
        // Munculkan kembali objek utama ketika serpihan sudah kumpul
        gsap.to(obj3Main.current.scale, { 
           x: 1, y: 1, z: 1, 
           duration: 0.6, ease: 'power2.out', delay: 0.5 
        });
        
        gsap.to(obj3Shards.current.children.map(c => c.scale), { 
           x: 0, y: 0, z: 0, 
           duration: 0.2, delay: 0.6 
        });
      }
    });
    return () => ctx.revert();
  }, [rightClicked]);

  useFrame((state, delta) => {
    if (!mainGroup.current) return; // Mencegah crash jika ref belum di-mount

    // Bouncing halus bola utama
    if (obj1.current) {
      obj1.current.position.y = Math.sin(state.clock.elapsedTime) * 0.15;
    }
  });

  return (
    <group ref={mainGroup}>
      
      {/* ==========================================
          OBJEK 1 (TENGAH): Bola Belah Dua + Teks "Adicahyo"
          ========================================== */}
      <group ref={obj1} position={[0, 0, 0]}>
        <Text 
          ref={textRef} 
          fontSize={0.8} 
          color="#a78bfa" 
          anchorX="center" 
          anchorY="middle" 
          scale={[0, 0, 0]}
          material-toneMapped={false}
        >
          Adicahyo
        </Text>

        <group ref={obj1Top}>
          <mesh>
            <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#1e1e1e" roughness={0.1} metalness={1} emissive="#2e1065" emissiveIntensity={0.2} side={THREE.DoubleSide} />
          </mesh>
          <mesh scale={1.02}>
            <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshBasicMaterial color="#8b5cf6" wireframe={true} transparent opacity={0.5} side={THREE.DoubleSide}/>
          </mesh>
        </group>

        <group ref={obj1Bottom}>
          <mesh>
            <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#1e1e1e" roughness={0.1} metalness={1} emissive="#2e1065" emissiveIntensity={0.2} side={THREE.DoubleSide} />
          </mesh>
          <mesh scale={1.02}>
            <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshBasicMaterial color="#8b5cf6" wireframe={true} transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>


      {/* ==========================================
          OBJEK 2 (KIRI): Interaktif Tentang Saya
          ========================================== */}
      <group ref={obj2} position={[-4, 0, -2]}>
        
        {/* Main Objek Visual (Kini bebas, tanpa hitbox & trigger 3D) */}
        <group ref={obj2Main}>
          <mesh>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={leftClicked ? "#34d399" : "#10b981"} roughness={0.2} metalness={0.8} />
            <mesh scale={1.05}>
              <icosahedronGeometry args={[1, 1]} />
              <meshBasicMaterial color="#34d399" wireframe={true} transparent opacity={0.4} />
            </mesh>
          </mesh>
        </group>

        {/* Serpihan */}
        <group ref={obj2Shards}>
          {shardsLeftPos.map((pos, idx) => (
            <mesh key={`sL-${idx}`} scale={[0,0,0]}>
              <tetrahedronGeometry args={[0.25, 0]} />
              <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.9} />
            </mesh>
          ))}
        </group>

        {/* Tombol Pemicu Mengambang (Sangat Stabil untuk Diklik) */}
        <Html position={[0, -1.8, 0]} center zIndexRange={[50, 0]}>
          <div style={{ opacity: leftClicked ? 0 : 1, pointerEvents: leftClicked ? 'none' : 'auto', transition: 'opacity 0.3s' }}>
            <button className="trigger-btn" onClick={() => { setLeftClicked(true); setRightClicked(false); }} title="Buka Profil">
              👨‍💻
            </button>
          </div>
        </Html>

        {/* Panel HTML 3D Melayang */}
        <Html 
          position={[0, 0, 1]} 
          center 
          distanceFactor={6}
          zIndexRange={[100, 0]}
        >
          <div 
            className="html-panel-container"
            style={{
              opacity: leftClicked ? 1 : 0, 
              pointerEvents: leftClicked ? 'auto' : 'none',
              transition: 'opacity 0.6s ease 0.4s'
            }}
          >
            <div className="info-card">
              <button className="close-btn" onClick={() => setLeftClicked(false)}>✕</button>
              <h2>Tentang Saya</h2>
              <p>Halo! Saya adalah seorang Frontend Developer yang sangat antusias dengan dunia 3D interaktif. Bagi saya, keindahan visual sama pentingnya dengan fungsionalitas kode.</p>
              <p>Melalui website portofolio interaktif ini, saya ingin menunjukkan bahwa web modern bisa terasa ajaib layaknya eksplorasi visual tingkat lanjut.</p>
            </div>
          </div>
        </Html>
      </group>


      {/* ==========================================
          OBJEK 3 (KANAN): Interaktif Keahlian & Kontak
          ========================================== */}
      <group ref={obj3} position={[4, 0, -2]}>
        
        {/* Main Objek Visual (Kini bebas, tanpa hitbox & trigger 3D) */}
        <group ref={obj3Main}>
          <mesh>
            <torusKnotGeometry args={[0.6, 0.2, 64, 16]} />
            <meshStandardMaterial color={rightClicked ? "#fb7185" : "#f43f5e"} roughness={0.1} metalness={0.9} wireframe={true} />
          </mesh>
        </group>

        {/* Serpihan */}
        <group ref={obj3Shards}>
          {shardsRightPos.map((pos, idx) => (
            <mesh key={`sR-${idx}`} scale={[0,0,0]}>
              <boxGeometry args={[0.15, 0.15, 0.15]} />
              <meshStandardMaterial color="#f43f5e" roughness={0.2} metalness={0.8} wireframe={true} />
            </mesh>
          ))}
        </group>

        {/* Tombol Pemicu Mengambang */}
        <Html position={[0, -1.8, 0]} center zIndexRange={[50, 0]}>
          <div style={{ opacity: rightClicked ? 0 : 1, pointerEvents: rightClicked ? 'none' : 'auto', transition: 'opacity 0.3s' }}>
            <button className="trigger-btn" onClick={() => { setRightClicked(true); setLeftClicked(false); }} title="Buka Keahlian">
              🚀
            </button>
          </div>
        </Html>

        {/* Panel HTML 3D Melayang */}
        <Html 
          position={[0, 0, 1]} 
          center 
          distanceFactor={6}
          zIndexRange={[100, 0]}
        >
          <div 
            className="html-panel-container"
            style={{
              opacity: rightClicked ? 1 : 0, 
              pointerEvents: rightClicked ? 'auto' : 'none',
              transition: 'opacity 0.6s ease 0.4s'
            }}
          >
            <div className="info-card">
              <button className="close-btn" onClick={() => setRightClicked(false)}>✕</button>
              <h2>Keahlian</h2>
              <ul className="skills-list">
                <li>React.js & WebGL Ecosystem</li>
                <li>Three.js & React-Three-Fiber</li>
                <li>Animasi Lanjutan GSAP</li>
                <li>Desain UI/UX Futuristik</li>
              </ul>
              
              <div style={{ marginTop: '1.5rem' }}>
                <h2 style={{ fontSize: '1.4rem' }}>Mari Berdiskusi</h2>
                <button className="contact-btn" onClick={() => alert("Membuka Email...")}>Email Saya Sekarang</button>
              </div>
            </div>
          </div>
        </Html>
      </group>
      
    </group>
  );
}
