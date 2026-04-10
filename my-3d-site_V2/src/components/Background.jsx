import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

const STAR_COUNT = 2500

export default function Background() {
  const starsRef = useRef()

  // 별 위치를 한 번만 계산
  const positions = useMemo(() => {
    const arr = new Float32Array(STAR_COUNT * 3)
    for (let i = 0; i < STAR_COUNT; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 180  // x
      arr[i * 3 + 1] = (Math.random() - 0.5) * 180  // y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 80 - 15  // z (카메라 뒤쪽에 치우침)
    }
    return arr
  }, [])

  // 별 크기 (랜덤 변화)
  const sizes = useMemo(() => {
    const arr = new Float32Array(STAR_COUNT)
    for (let i = 0; i < STAR_COUNT; i++) {
      arr[i] = Math.random() * 0.4 + 0.05
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!starsRef.current) return
    starsRef.current.rotation.y += delta * 0.006
    starsRef.current.rotation.x += delta * 0.002
  })

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={STAR_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ffffff"
        transparent
        opacity={0.75}
        sizeAttenuation
        fog={false}
      />
    </points>
  )
}