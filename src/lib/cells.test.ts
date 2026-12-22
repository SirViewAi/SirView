import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CELL_COUNT,
  CHECK_FIGURE,
  FLOW_FIGURE,
  PROMPT_FIGURE,
  QUANTS,
  QUANT_GRID,
  flowDistance,
  pathLength,
  pointOnPath,
  quantCells,
  quantFigure,
  travel,
  travelLegs,
  typeset,
  voiceFigure,
  wordFigure,
} from './cells.ts'

test('cell alphabet covers Turkish, Latin accents, digits and slash commands', () => {
  for (const ch of 'abcçdefgğhıijklmnoöpqrsştuüvwxyzäéèêñãßå0123456789/-_.,:!?+ ') {
    assert.ok(typeset(ch), `missing glyph: ${ch}`)
  }
  assert.equal(typeset('привет'), null)
})

test('accents and dotless i produce distinct glyphs', () => {
  const size = (s: string) => typeset(s)!.points.length
  assert.ok(size('ö') > size('o'))
  assert.ok(size('ş') > size('s'))
  assert.ok(size('i') > size('ı'))
})

test('figures stay inside their stage and the cell budget', () => {
  const figures = {
    olnoz: wordFigure('olnoz'),
    sirview: wordFigure('sirview', 'base'),
    longest: wordFigure('mmmmmmmmmmmm'),
    flow: FLOW_FIGURE,
    voice: voiceFigure(() => 1),
    prompt: PROMPT_FIGURE,
    check: CHECK_FIGURE,
    quant: quantFigure(14.96),
  }
  for (const [name, figure] of Object.entries(figures)) {
    for (const [w, h] of [[1232, 301], [328, 80]]) {
      const cells = figure.place(w, h)
      assert.ok(cells.length > 0 && cells.length <= CELL_COUNT, `${name}: ${cells.length}`)
      for (const { x, y, s } of cells) {
        assert.ok(x - s / 2 >= -0.01 && x + s / 2 <= w + 0.01, `${name} x`)
        assert.ok(y - s / 2 >= -0.01 && y + s / 2 <= h + 0.01, `${name} y`)
      }
    }
  }
})

test('flow signal reaches the three groups in wire order', () => {
  assert.ok(flowDistance(0, 7) < flowDistance(11, 7))
  assert.ok(flowDistance(13, 7) < flowDistance(13, 1))
  assert.equal(flowDistance(13, 1), flowDistance(13, 13))
})

test('quant blocks are proportional to file size and fit the grid', () => {
  const counts = QUANTS.map((q) => quantCells(q.gib))
  assert.deepEqual(counts, [479, 254, 147, 94])
  assert.ok(counts[0] <= QUANT_GRID.cols * QUANT_GRID.rows)
  const filled = quantFigure(4.58).place(1232, 308).filter((c) => c.hot)
  assert.equal(filled.length, 147)
})

test('travel legs never overlap and finish before the page ends', () => {
  for (const viewport of [700, 900, 2000]) {
    const legs = travelLegs([260, 1900, 3500, 4600, 5600, 6700], viewport, 7000 - viewport)
    let previous = 0
    for (const { start, end } of legs) {
      assert.ok(start >= previous, 'overlap')
      assert.ok(end > start, 'inverted')
      previous = end
    }
    assert.ok(legs[0].start > 0)
  }
})

const PATHS = [
  { ax: 100, ay: 250, bx: 700, by: 1850, lane: 1380 },
  { ax: 700, ay: 1850, bx: 40, by: 3700, lane: 1380 },
  { ax: 40, ay: 3700, bx: 200, by: 4400, lane: 1380 },
]
const at = (u: number) => {
  const leg = Math.min(PATHS.length - 1, Math.floor(u))
  return pointOnPath(PATHS[leg], u - leg)
}

test('paths start and end on their stages', () => {
  assert.deepEqual([at(0).x, at(0).y], [100, 250])
  assert.deepEqual([at(3).x, at(3).y], [200, 4400])
  assert.equal(pathLength(PATHS[0]), 1280 + 1600 + 680)
})

test('visible cells never exceed the speed limit, in either direction', () => {
  const dt = 1 / 60
  const maxSpeed = 800
  for (const [from, goal, scroll] of [[0, 3, 4000], [3, 0, 0], [0, 1, 1640], [2, 1, 1640]]) {
    const view = { top: scroll - 200, bottom: scroll + 1100 }
    const cell = { at: from, speed: 0 }
    let previous = at(cell.at)
    let seconds = 0
    while (cell.at !== goal && seconds < 10) {
      travel(cell, goal, (leg) => PATHS[leg], view, maxSpeed, dt)
      const next = at(cell.at)
      const inside = (y: number) => y > view.top + 1 && y < view.bottom - 1
      if (inside(previous.y) && inside(next.y)) {
        const distance = Math.abs(next.x - previous.x) + Math.abs(next.y - previous.y)
        assert.ok(distance <= maxSpeed * dt + 0.5, `${from}->${goal}: ${distance}`)
      }
      previous = next
      seconds += dt
    }
    assert.equal(cell.at, goal)
    assert.ok(seconds < 5, `${from}->${goal} took ${seconds}s`)
  }
})

test('cells keep pace with a steadily scrolling page', () => {
  const dt = 1 / 60
  const scrollSpeed = 900
  const cell = { at: 0, speed: 0 }
  let scroll = 0
  while (cell.at < 1 && scroll < 4000) {
    const view = { top: scroll - 100, bottom: scroll + 1000 }
    travel(cell, 1, (leg) => PATHS[leg], view, 900, dt, scrollSpeed * dt)
    scroll += scrollSpeed * dt
  }
  // Figür (y 1850) hâlâ ekrandayken yerine oturmalı
  assert.ok(scroll < 1850, `arrived at scroll ${scroll}`)
})

test('a figure stays whole while its section is anchored under the header', () => {
  // 1440x900 yerleşimi: sahne merkezleri ve menü bağlantılarının kaydırma konumları
  const centers = [262, 1928, 3739, 4403, 5322, 6880]
  const anchors = [0, 1638, 3307, 4190, 4814, 6176]
  const legs = travelLegs(centers, 900, 6176)
  anchors.forEach((scroll, k) => {
    if (k > 0) assert.ok(scroll >= legs[k - 1].end, `stage ${k} not formed`)
    if (k < legs.length) assert.ok(scroll <= legs[k].start, `stage ${k} dissolving`)
  })
})
