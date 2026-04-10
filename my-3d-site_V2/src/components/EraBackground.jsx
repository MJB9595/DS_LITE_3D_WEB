import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'
import { CONSOLES } from '../data/consoles'

const TOTAL = CONSOLES.length

export default function EraBackground() {
  const { scene } = useThree()
  const scroll = useScroll()

  // scene.background를 가리키는 영구 Color 객체
  const bgColor = useRef(new THREE.Color())
  const lerpA   = useRef(new THREE.Color())
  const lerpB   = useRef(new THREE.Color())

  useEffect(() => {
    // 초기 배경색 설정
    bgColor.current.set(CONSOLES[0].eraColor).multiplyScalar(0.12)
    scene.background = bgColor.current

    return () => {
      scene.background = null
    }
  }, [scene])

  useFrame(() => {
    const offset = scroll.offset
    // 0 ~ TOTAL-1 범위로 매핑해서 각 콘솔 사이 부드럽게 보간
    const pageF = Math.max(0, offset * (TOTAL - 1))
    const pageIndex = Math.min(Math.floor(pageF), TOTAL - 2)
    const t = pageF - pageIndex

    lerpA.current.set(CONSOLES[pageIndex].eraColor)
    lerpB.current.set(CONSOLES[pageIndex + 1].eraColor)
    lerpA.current.lerp(lerpB.current, t)

    // 어둡게 눌러서 배경으로 사용
    bgColor.current.setRGB(
      lerpA.current.r * 0.11,
      lerpA.current.g * 0.11,
      lerpA.current.b * 0.11
    )
  })

  return null
}