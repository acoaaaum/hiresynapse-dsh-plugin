/**
 * Browser bridge for the workbench panel.
 *
 * The shared /api channel posts `{ type: 'client-request', rpcId, method,
 * payload }` and validates the reply as a ConnectionRpcHandlerResult
 * (`{ ok: true, value }` or `{ ok: false, error }`) inside the server-response
 * envelope. Service failures therefore travel as ok:false with HTTP 200 so the
 * panel can show the real message; only a malformed request is a 400.
 */

export const BRIDGE_PATH = '/api/hiresynapse/invoke'

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function failure(rpcId, message, code = 'hiresynapse-error') {
  return Response.json({
    type: 'server-response',
    rpcId,
    result: { ok: false, error: { code, message: String(message || 'HireSynapse error'), details: {} } },
  })
}

export function createBridgeRoute(service) {
  return {
    path: BRIDGE_PATH,
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request) {
      let envelope
      try {
        envelope = await request.json()
      } catch {
        return Response.json({ error: 'invalid hiresynapse envelope' }, { status: 400 })
      }
      if (!isRecord(envelope) || envelope.type !== 'client-request' || typeof envelope.rpcId !== 'string') {
        return Response.json({ error: 'invalid hiresynapse envelope' }, { status: 400 })
      }
      const payload = isRecord(envelope.payload) ? envelope.payload : {}
      const endpoint = typeof payload.endpoint === 'string'
        ? payload.endpoint
        : typeof envelope.method === 'string'
          ? envelope.method
          : ''
      if (!endpoint) return Response.json({ error: 'missing hiresynapse endpoint' }, { status: 400 })
      const body = isRecord(payload.payload) ? payload.payload : {}
      try {
        const value = await service.handleRpc(endpoint, body)
        return Response.json({ type: 'server-response', rpcId: envelope.rpcId, result: { ok: true, value } })
      } catch (error) {
        return failure(envelope.rpcId, (error && error.message) || error)
      }
    },
  }
}
