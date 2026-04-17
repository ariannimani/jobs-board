import type { Metric } from 'web-vitals'

export function useVitals() {
  if (import.meta.server) return

  onMounted(async () => {
    const { onCLS, onINP, onLCP, onFCP, onTTFB } = await import('web-vitals')

    function sendMetric(metric: Metric) {
      if (import.meta.dev) {
        console.log(`[web-vitals] ${metric.name}:`, metric.value.toFixed(1))
      }

      $fetch('/api/vitals', {
        method: 'POST',
        body: {
          name: metric.name,
          value: metric.value,
          rating: metric.rating,
          delta: metric.delta,
          id: metric.id,
          navigationType: metric.navigationType,
          url: window.location.href,
        },
      }).catch(() => {})
    }

    onCLS(sendMetric)
    onINP(sendMetric)
    onLCP(sendMetric)
    onFCP(sendMetric)
    onTTFB(sendMetric)
  })
}
