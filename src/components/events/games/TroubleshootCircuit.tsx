import { useMemo, useState } from 'react'
import { RotateCcw, Zap } from 'lucide-react'
import { sfx } from './gameAudio'

// Top=0, Right=1, Bottom=2, Left=3
type PipeKind = 'straight' | 'corner' | 'tee'

interface Cell {
  kind: PipeKind
  rot: number
}

interface LevelDef {
  name: string
  size: number
  par: number
  layout: PipeKind[][]
}

const LEVELS: LevelDef[] = [
  {
    name: 'STAGE 1 · 4x4 BUS',
    size: 4,
    par: 10,
    layout: [
      ['straight', 'corner', 'corner', 'straight'],
      ['corner', 'tee', 'corner', 'corner'],
      ['straight', 'corner', 'tee', 'straight'],
      ['corner', 'straight', 'corner', 'straight'],
    ],
  },
  {
    name: 'STAGE 2 · 4x4 MATRIX',
    size: 4,
    par: 12,
    layout: [
      ['corner', 'tee', 'straight', 'corner'],
      ['tee', 'corner', 'tee', 'straight'],
      ['corner', 'straight', 'corner', 'tee'],
      ['straight', 'tee', 'corner', 'corner'],
    ],
  },
  {
    name: 'STAGE 3 · 5x5 CORE',
    size: 5,
    par: 16,
    layout: [
      ['straight', 'corner', 'tee', 'corner', 'straight'],
      ['corner', 'tee', 'corner', 'straight', 'corner'],
      ['tee', 'corner', 'straight', 'tee', 'straight'],
      ['corner', 'straight', 'tee', 'corner', 'tee'],
      ['straight', 'corner', 'straight', 'tee', 'straight'],
    ],
  },
]

function getConnections(cell: Cell): number[] {
  const base =
    cell.kind === 'straight' ? [1, 3] : cell.kind === 'corner' ? [0, 1] : [0, 1, 3]
  return base.map((dir) => (dir + cell.rot) % 4)
}

function traceEnergized(grid: Cell[][]): { energized: Set<string>; solved: boolean } {
  const n = grid.length
  const energized = new Set<string>()
  if (!getConnections(grid[0][0]).includes(3)) {
    return { energized, solved: false }
  }
  const queue: [number, number][] = [[0, 0]]
  energized.add('0,0')
  const dr = [-1, 0, 1, 0]
  const dc = [0, 1, 0, -1]
  let solved = false

  while (queue.length > 0) {
    const [r, c] = queue.shift()!
    const conns = getConnections(grid[r][c])
    if (r === n - 1 && c === n - 1 && conns.includes(1)) {
      solved = true
    }
    for (const dir of conns) {
      const nr = r + dr[dir]
      const nc = c + dc[dir]
      if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue
      const opp = (dir + 2) % 4
      if (getConnections(grid[nr][nc]).includes(opp)) {
        const key = `${nr},${nc}`
        if (!energized.has(key)) {
          energized.add(key)
          queue.push([nr, nc])
        }
      }
    }
  }
  return { energized, solved }
}

function buildGrid(level: LevelDef): Cell[][] {
  for (let attempt = 0; attempt < 25; attempt++) {
    const g = level.layout.map((row) =>
      row.map((kind) => ({ kind, rot: Math.floor(Math.random() * 4) }))
    )
    if (!traceEnergized(g).solved) return g
  }
  return level.layout.map((row) => row.map((kind) => ({ kind, rot: 0 })))
}

export default function TroubleshootCircuit(): JSX.Element {
  const [stageIdx, setStageIdx] = useState(0)
  const level = LEVELS[stageIdx]
  const [grid, setGrid] = useState<Cell[][]>(() => buildGrid(LEVELS[0]))
  const [moves, setMoves] = useState(0)

  const { energized, solved } = useMemo(() => traceEnergized(grid), [grid])

  const loadStage = (idx: number) => {
    setStageIdx(idx)
    setGrid(buildGrid(LEVELS[idx]))
    setMoves(0)
    sfx.click()
  }

  const rotateCell = (r: number, c: number) => {
    if (solved) return
    const next = grid.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? { ...cell, rot: (cell.rot + 1) % 4 } : cell))
    )
    setGrid(next)
    setMoves((m) => m + 1)
    if (traceEnergized(next).solved) sfx.win()
    else sfx.click()
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          {LEVELS.map((lv, idx) => (
            <button
              key={lv.name}
              type="button"
              onClick={() => loadStage(idx)}
              className="px-2 py-1 border text-[10px] font-bold cursor-pointer"
              style={{
                borderColor: idx === stageIdx ? 'var(--event-accent)' : 'var(--event-rule)',
                backgroundColor: idx === stageIdx ? 'var(--event-accent)' : 'var(--event-bg)',
                color: idx === stageIdx ? 'var(--event-on-accent)' : 'var(--event-ink)',
              }}
            >
              S{idx + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span>MOVES: <strong>{moves}</strong> <span className="opacity-65">(PAR {level.par})</span></span>
          <button type="button" onClick={() => loadStage(stageIdx)} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
            <RotateCcw size={12} /> SCRAMBLE
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <span className="font-mono text-[11px] font-bold self-start mt-4" style={{ color: 'var(--event-accent)' }}>
          IN →
        </span>
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${level.size}, minmax(0, 1fr))` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const live = energized.has(`${r},${c}`)
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => rotateCell(r, c)}
                  aria-label={`Rotate circuit tile ${r + 1},${c + 1}`}
                  className="w-12 h-12 sm:w-14 sm:h-14 border flex items-center justify-center cursor-pointer transition-colors"
                  style={{
                    borderColor: live ? 'var(--event-accent)' : 'var(--event-rule)',
                    backgroundColor: live ? 'rgba(145, 44, 34, 0.14)' : 'var(--event-bg)',
                    boxShadow: live ? 'inset 0 0 10px rgba(145, 44, 34, 0.2)' : 'none',
                  }}
                >
                  <svg
                    viewBox="0 0 40 40"
                    className="w-9 h-9 transition-transform duration-150"
                    style={{
                      transform: `rotate(${cell.rot * 90}deg)`,
                      color: live ? 'var(--event-accent)' : 'var(--event-copy)',
                      opacity: live ? 1 : 0.65,
                    }}
                  >
                    {cell.kind === 'straight' && (
                      <line x1="0" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    )}
                    {cell.kind === 'corner' && (
                      <path d="M 20 0 L 20 20 L 40 20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                    {cell.kind === 'tee' && (
                      <path d="M 0 20 L 40 20 M 20 0 L 20 20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    )}
                  </svg>
                </button>
              )
            })
          )}
        </div>
        <span className="font-mono text-[11px] font-bold self-end mb-4" style={{ color: 'var(--event-accent)' }}>
          → OUT
        </span>
      </div>

      <p className="text-center font-mono text-xs flex items-center justify-center gap-1.5" style={{ color: 'var(--event-copy)' }}>
        <Zap size={13} style={{ color: 'var(--event-accent)' }} />
        {solved
          ? `${level.name} ROUTED in ${moves} moves! ${moves <= level.par ? '★★★ MASTER!' : '★★☆ CLEARED'}`
          : `${level.name} · Energized traces glow as you connect IN → OUT.`}
      </p>
    </div>
  )
}
