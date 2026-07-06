import type { ReactElement } from 'react'

// Pseudo-QR visual generated deterministically from a string (dekoratif, bukan QR asli)
export default function FakeQR({ value, size = 96 }: { value: string; size?: number }) {
  const n = 21
  let h = 0
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) >>> 0
  const cell = size / n
  const rects: ReactElement[] = []

  const rng = (i: number) => {
    const x = Math.sin(h + i * 12.9898) * 43758.5453
    return x - Math.floor(x)
  }

  const isFinder = (r: number, c: number) => {
    const inBox = (br: number, bc: number) => r >= br && r < br + 7 && c >= bc && c < bc + 7
    return inBox(0, 0) || inBox(0, n - 7) || inBox(n - 7, 0)
  }

  const cellFill = (r: number, c: number) => {
    if (isFinder(r, c)) {
      const lr = r >= n - 7 ? r - (n - 7) : r
      const lc = c >= n - 7 ? c - (n - 7) : c
      const edge = lr === 0 || lr === 6 || lc === 0 || lc === 6
      const core = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4
      return edge || core
    }
    return rng(r * n + c) > 0.5
  }

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (cellFill(r, c)) rects.push(<rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} />)
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg bg-white p-1" shapeRendering="crispEdges">
      <g fill="#0b1220">{rects}</g>
    </svg>
  )
}
