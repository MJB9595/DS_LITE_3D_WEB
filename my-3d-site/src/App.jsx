import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ScrollControls, Scroll, useScroll, Environment, useGLTF, Float, ContactShadows } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'

// 💡 CSS 파일 임포트
import './App.css' 

function MovingModel({ path }) {
  const { scene } = useGLTF(path)
  const modelRef = useRef()
  const scroll = useScroll()

  useFrame(() => {
    const r1 = scroll.offset
    modelRef.current.rotation.y = r1 * Math.PI * 2
    modelRef.current.position.y = Math.sin(r1 * Math.PI) * 1.0 - 0.5
    modelRef.current.position.z = r1 * 2
  })

  return <primitive ref={modelRef} object={scene} scale={0.4} />
}

function App() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 60, 100], fov: 45 }}>
        
        <Environment preset="city" environmentIntensity={0.1} />
        <ambientLight intensity={0.2} /> 
        <spotLight position={[10, 30, 10]} intensity={0.5} penumbra={1} />

        <ScrollControls pages={3} damping={0.2}>
          <Suspense fallback={null}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
              {/* 모델 파일 경로를 확인해주세요 */}
              <MovingModel path="/nintendo_ds_lite.glb" />
            </Float>
          </Suspense>

          <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={1} />

          {/* 📝 CSS 클래스로 분리되어 HTML 구조가 한눈에 들어옵니다 */}
          <Scroll html className="scroll-container">
            <div className="page page-1">
              <h1 className="title-text">DS LITE</h1>
            </div>

            <div className="page page-2">
              <h1 className="title-text">
                DUAL<br />SCREEN
              </h1>
            </div>

            <div className="page page-3">
              <h1 className="title-text">LEGEND</h1>
            </div>
          </Scroll>
        </ScrollControls>

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={1} mipmapBlur={true} intensity={0.2} />
          <Noise opacity={0.03} />
          <Vignette eskil={false} offset={0.1} darkness={0.7} />
        </EffectComposer>

      </Canvas>
    </div>
  )
}

export default App