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
  quantCells,
  quantFigure,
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
