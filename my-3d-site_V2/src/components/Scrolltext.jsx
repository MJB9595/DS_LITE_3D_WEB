import { CONSOLES } from '../data/consoles'

// ─── 텍스트 섹션 ────────────────────────────────────────────────────────────
// 위치(textSide), 텍스트 내용, 애니메이션 타입 등은
// consoles.js 데이터만 수정하면 전체 반영됩니다.

export default function ScrollText() {
  return (
    <>
      {CONSOLES.map((c, i) => (
        <div
          key={c.id}
          className={`console-page side-${c.textSide}`}
        >
          <div className="text-block">
            {/* 순번 뱃지 */}
            <span className="era-index">
              {String(i + 1).padStart(2, '0')} / {String(CONSOLES.length).padStart(2, '0')}
            </span>

            {/* 출시 연도 */}
            <span className="era-year">{c.year}</span>

            {/* 콘솔 이름 — 나중에 실제 캐치프레이즈로 교체 가능 */}
            <h1 className="console-name">{c.name}</h1>

            {/* 플레이스홀더 라벨 — 나중에 서브 카피로 교체 */}
            <p className="console-label">{c.label}</p>

            {/* 구분선 — 시각적 리듬 */}
            <div className="divider" />
          </div>
        </div>
      ))}
    </>
  )
}