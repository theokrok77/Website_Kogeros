import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateNights } from '../src/modules/bookings/service.js'

test('calculateNights returns exact day difference', () => {
  assert.equal(calculateNights('2026-08-01', '2026-08-05'), 4)
})

test('calculateNights returns 0 for invalid date range', () => {
  assert.equal(calculateNights('2026-08-05', '2026-08-01'), 0)
})
