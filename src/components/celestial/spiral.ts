/**
 * Espiral de Fibonacci construída termo a termo: cada arco é um quarto de círculo
 * de raio F(n), tangente ao anterior, inscrito no quadrado de lado F(n).
 */
export const FIBONACCI = [1, 1, 2, 3, 5, 8, 13, 21, 34] as const

export type Turn = {
  /** Termo da sequência (raio do arco e lado do quadrado). */
  size: number
  arc: string
  square: { x: number; y: number }
}

type Point = [number, number]

function build() {
  let point: Point = [0, 0]
  let heading: Point = [0, 1]
  return FIBONACCI.map((size) => {
    const normal: Point = [heading[1], -heading[0]]
    const center: Point = [point[0] + normal[0] * size, point[1] + normal[1] * size]
    const end: Point = [center[0] + heading[0] * size, center[1] + heading[1] * size]
    const corner: Point = [point[0] + heading[0] * size, point[1] + heading[1] * size]
    const xs = [point[0], center[0], end[0], corner[0]]
    const ys = [point[1], center[1], end[1], corner[1]]
    const turn: Turn = {
      size,
      arc: `M${point[0]} ${point[1]}A${size} ${size} 0 0 0 ${end[0]} ${end[1]}`,
      square: { x: Math.min(...xs), y: Math.min(...ys) },
    }
    point = end
    heading = normal
    return turn
  })
}

export const TURNS = build()

/** Caixa que envolve os primeiros "count" quadrados, com folga para o traço. */
export function spiralBox(count: number) {
  const turns = TURNS.slice(0, count)
  const x = Math.min(...turns.map((t) => t.square.x))
  const y = Math.min(...turns.map((t) => t.square.y))
  const width = Math.max(...turns.map((t) => t.square.x + t.size)) - x
  const height = Math.max(...turns.map((t) => t.square.y + t.size)) - y
  const pad = Math.max(width, height) * 0.02
  return `${x - pad} ${y - pad} ${width + pad * 2} ${height + pad * 2}`
}
