import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls, Scroll, Environment } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'

import './App.css'
import { CONSOLES } from './data/consoles'
import Background    from './components/Background'
import EraBackground from './components/EraBackground.jsx'
import ConsoleModel  from './components/ConsoleModel.jsx'
import ScrollText    from './components/ScrollText'

export default function App() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 40, 100], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        {/* 환경광 */}
        <Environment preset="city" environmentIntensity={0.15} />
        <ambientLight intensity={0.35} />

        {/* 주 조명 — 위쪽 앞에서 비춤 */}
        <spotLight
          position={[8, 16, 10]}
          intensity={1.8}
          penumbra={1}
          castShadow
          color="#ffffff"
        />

        {/* 보조 색광 — 시대감 연출 */}
        <pointLight position={[-10, -6, -8]} intensity={1.0} color="#3344cc" />
        <pointLight position={[10,   8,  8]} intensity={0.6} color="#ff3322" />

        <ScrollControls pages={CONSOLES.length} damping={0.28}>
          {/* ── Three.js 레이어 ─────────────────────────────── */}
          <Background />      {/* 별 파티클 */}
          <EraBackground />   {/* 시대별 배경색 보간 */}

          <Suspense fallback={null}>
            <ConsoleModel />  {/* 스크롤에 따라 교체되는 3D 모델 */}
          </Suspense>

          {/* ── HTML 오버레이 레이어 ─────────────────────────── */}
          <Scroll html className="scroll-wrapper">
            <ScrollText />
          </Scroll>
        </ScrollControls>

        {/* 후처리 */}
        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.85} mipmapBlur intensity={0.55} />
          <Noise opacity={0.04} />
          <Vignette eskil={false} offset={0.08} darkness={0.78} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}