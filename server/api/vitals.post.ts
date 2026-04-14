export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  // Log web-vitals metrics to console — plug in a real analytics sink in production
  console.log('[web-vitals]', JSON.stringify(body))
  return { ok: true }
})
