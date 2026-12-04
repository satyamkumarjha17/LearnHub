import test from 'node:test'
import assert from 'node:assert/strict'
import { z } from 'zod'
import { errorHandler } from '../src/middleware/errors.js'

test('Zod v4 validation errors remain safe client errors with field details', () => {
  const parsed = z.object({ email: z.string().email() }).safeParse({ email: 'not-an-email' })
  assert.equal(parsed.success, false)

  let statusCode
  let responseBody
  const response = {
    status(code) { statusCode = code; return this },
    json(body) { responseBody = body; return this }
  }
  errorHandler(parsed.error, {}, response, () => {})

  assert.equal(statusCode, 400)
  assert.equal(responseBody.message, 'Validation failed')
  assert.equal(responseBody.errors[0].field, 'email')
})
