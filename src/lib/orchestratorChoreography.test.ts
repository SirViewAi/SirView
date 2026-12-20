import test from 'node:test'
import assert from 'node:assert/strict'
import {
  evaluateOrchestratorFrame,
  FLOW_EDGES,
  LOOP_DURATION,
  samplePolyline,
} from './orchestratorChoreography'

test('2-Beyin Hafıza never has any incoming or outgoing wire edges', () => {
  const memoryEdges = FLOW_EDGES.filter(
    (e) => e.from === 'memory' || e.to === 'memory',
  )
  assert.equal(
    memoryEdges.length,
    0,
    '2-Beyin Hafıza must never be wired with arrows to other nodes',
  )
})

test('starts with 6 default nodes matching real Olnoz screenshot', () => {
  const f0 = evaluateOrchestratorFrame(0.3)
  assert.equal(f0.phase, 'setup')
  assert.equal(f0.nodeCount, 6)
  assert.equal(f0.headerBadge?.text, '! 5 kutu eksik')
  assert.equal(f0.modeBadge, '[ GEZİNME ]')
})

test('expanded boxes do not auto-wire; right-click creates live wire to target', () => {
  const fBefore = evaluateOrchestratorFrame(11.6)
  const coderEdgeBefore = fBefore.edges.find(
    (e) => e.def.id === 'coder1-coder2',
  )
  assert.equal(
    coderEdgeBefore?.visible,
    false,
    'edge must not exist before manual right-click wiring completes',
  )

  const fWiring = evaluateOrchestratorFrame(12.6)
  assert.equal(fWiring.phase, 'wiring')
  assert.equal(fWiring.modeBadge, '[ BAĞLA ]')
  assert.equal(fWiring.mouse.crosshair, true)
  assert.equal(fWiring.liveWire?.sourceLabel, 'Kodlayıcı 1')
  assert.equal(fWiring.liveWire?.targetLabel, 'Kodlayıcı 2')

  const fAfter = evaluateOrchestratorFrame(13.7)
  const coderEdgeAfter = fAfter.edges.find((e) => e.def.id === 'coder1-coder2')
  assert.equal(
    coderEdgeAfter?.visible,
    true,
    'edge snaps into place after clicking target node',
  )
})

test('2-Beyin Hafıza opens authentic HAFIZA modal and increments 0/5 to 5/5 bağlı', () => {
  const fOpen = evaluateOrchestratorFrame(18.4)
  assert.equal(fOpen.phase, 'memory')
  assert.equal(fOpen.memoryModal.open, true)
  assert.equal(fOpen.memoryModal.connectedCount, 0)
  const memOpen = fOpen.nodes.find((n) => n.def.id === 'memory')
  assert.equal(memOpen?.statusText, '0/5 bağlı')

  const fDone = evaluateOrchestratorFrame(21.0)
  assert.equal(fDone.memoryModal.open, true)
  assert.equal(fDone.memoryModal.connectedCount, 5)
  const memDone = fDone.nodes.find((n) => n.def.id === 'memory')
  assert.equal(memDone?.statusText, '5/5 bağlı')
})

test('panorama holds steady full-frame 10-node view and loops cleanly', () => {
  const fPan = evaluateOrchestratorFrame(23.5)
  assert.equal(fPan.phase, 'panorama')
  assert.equal(fPan.nodeCount, 10)
  assert.equal(fPan.camera.zoom, 1.0)
  assert.equal(fPan.memoryModal.open, false)

  const a = evaluateOrchestratorFrame(0.5)
  const b = evaluateOrchestratorFrame(LOOP_DURATION + 0.5)
  assert.deepEqual(a.camera, b.camera)
  assert.deepEqual(samplePolyline([[0, 0], [100, 0]], 0.5), [50, 0])
})
