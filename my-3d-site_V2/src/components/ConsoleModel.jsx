import { useRef, useState, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useScroll, ContactShadows } from '@react-three/drei'
import { CONSOLES } from '../data/consoles'

const TOTAL = CONSOLES.length

// 고유 GLB 경로 미리 로드 — 파일이 추가될 때 자동으로 처리됨
const uniquePaths = [...new Set(CONSOLES.map(c => c.modelPath))]
uniquePaths.forEach(path => useGLTF.preload(path))

// ─── 단일 모델 렌더러 ───────────────────────────────────────────────────────
function SingleModel({ data }) {
  const { scene } = useGLTF(data.modelPath)
  // 같은 GLB를 여러 슬롯에서 써도 각각 독립 인스턴스로 동작
  const cloned = useMemo(() => scene.clone(), [scene])
  return <primitive object={cloned} scale={data.scale} />
}

// ─── 메인 컴포넌트 ──────────────────────────────────────────────────────────
export default function ConsoleModel() {
  const groupRef   = useRef()
  const scroll     = useScroll()
  const prevIndex  = useRef(0)
  const [currentIndex, setCurrentIndex] = useState(0)

  useFrame((state) => {
    if (!groupRef.current) return

    const offset   = scroll.offset
    const rawPage  = offset * TOTAL
    const newIndex = Math.min(Math.floor(rawPage), TOTAL - 1)

    // 페이지 전환 감지 → state 업데이트로 모델 교체
    if (newIndex !== prevIndex.current) {
      prevIndex.current = newIndex
      setCurrentIndex(newIndex)
    }

    // 스크롤에 비례한 Y축 회전 (전체 스크롤 동안 6바퀴)
    groupRef.current.rotation.y = offset * Math.PI * 12

    // 자연스러운 부유 애니메이션
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.2) * 0.15 - 0.3

    // 살짝 흔들리는 기울기
    groupRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.06
    groupRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.45) * 0.03
  })

  return (
    <group ref={groupRef}>
      {/* key로 인덱스 변경 시 자연스럽게 remount */}
      <Suspense fallback={null}>
        <SingleModel key={currentIndex} data={CONSOLES[currentIndex]} />
      </Suspense>

      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.45}
        scale={6}
        blur={2.5}
        far={3}
      />
    </group>
  )
}