export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  console.log('[web-vitals]', JSON.stringify(body))
  return { ok: true }
})
