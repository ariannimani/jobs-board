import Stripe from 'stripe'
import { z } from 'zod'

const CheckoutBodySchema = z.object({
  title: z.string().min(1),
  companyName: z.string().min(1),
})

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  if (!config.stripeSecretKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Stripe secret key is not configured. Set NUXT_STRIPE_SECRET_KEY in your environment.',
    })
  }

  const body = await readBody(event)
  const parsed = CheckoutBodySchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid checkout data',
      data: parsed.error.flatten(),
    })
  }

  const stripe = new Stripe(config.stripeSecretKey)

  const paymentIntent = await stripe.paymentIntents.create({
    amount: 4900,
    currency: 'usd',
    metadata: {
      title: parsed.data.title,
      companyName: parsed.data.companyName,
    },
  })

  return {
    clientSecret: paymentIntent.client_secret,
  }
})
