<script setup lang="ts">
import type { Stripe, StripeCardElement } from '@stripe/stripe-js'
import { PostJobSchema } from '../../types/post-job'
import type { PostJobForm } from '../../types/post-job'
import type { ZodFormattedError } from 'zod'

const { t } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()

useSeoMeta({
  title: () => t('postJob.title'),
})

const step = ref<'form' | 'payment'>('form')
const form = reactive<PostJobForm>({
  companyName: '',
  title: '',
  descriptionMarkdown: '',
  location: '',
  remote: 'remote',
  employmentType: 'full-time',
  seniority: 'mid',
  tags: '',
  salaryMin: undefined,
  salaryMax: undefined,
  salaryCurrency: undefined,
  applyUrl: '',
})

const errors = ref<ZodFormattedError<PostJobForm> | null>(null)
const submitting = ref(false)
const submitError = ref('')
const clientSecret = ref('')
let stripe: Stripe | null = null
let cardElement: StripeCardElement | null = null
const cardMountRef = ref<HTMLDivElement | null>(null)

const remoteOptions = [
  { value: 'onsite', label: '' },
  { value: 'hybrid', label: '' },
  { value: 'remote', label: '' },
]
const translatedRemoteOptions = computed(() =>
  remoteOptions.map((o) => ({ value: o.value, label: t(`remoteTypes.${o.value}`) })),
)

const employmentOptions = [
  { value: 'full-time', label: '' },
  { value: 'part-time', label: '' },
  { value: 'contract', label: '' },
  { value: 'internship', label: '' },
]
const translatedEmploymentOptions = computed(() =>
  employmentOptions.map((o) => ({ value: o.value, label: t(`employmentTypes.${o.value}`) })),
)

const seniorityOptions = [
  { value: 'junior', label: '' },
  { value: 'mid', label: '' },
  { value: 'senior', label: '' },
  { value: 'lead', label: '' },
  { value: 'principal', label: '' },
]
const translatedSeniorityOptions = computed(() =>
  seniorityOptions.map((o) => ({ value: o.value, label: t(`seniorityLevels.${o.value}`) })),
)

const currencyOptions = [
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'GBP', label: 'GBP' },
]

function getFieldError(field: keyof PostJobForm): string | undefined {
  return errors.value?.[field]?._errors?.[0]
}

async function onFormSubmit() {
  const parsed = PostJobSchema.safeParse(form)
  if (!parsed.success) {
    errors.value = parsed.error.format()
    return
  }

  errors.value = null
  submitting.value = true
  submitError.value = ''

  try {
    const result = await $fetch('/api/checkout', {
      method: 'POST',
      body: {
        title: form.title,
        companyName: form.companyName,
      },
    })

    if (!result.clientSecret) {
      submitError.value = 'Could not initialize payment. Please try again.'
      return
    }

    clientSecret.value = result.clientSecret

    const { loadStripe } = await import('@stripe/stripe-js')
    stripe = await loadStripe(config.public.stripePublishableKey)
    if (!stripe) {
      submitError.value = 'Stripe failed to load. Please try again.'
      return
    }

    step.value = 'payment'

    await nextTick()

    const elements = stripe.elements()
    cardElement = elements.create('card', {
      style: {
        base: {
          fontSize: '16px',
          color: '#0f172a',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          '::placeholder': { color: '#94a3b8' },
        },
      },
    })

    if (cardMountRef.value) {
      cardElement.mount(cardMountRef.value)
    }
  }
  catch (err: unknown) {
    submitError.value = err instanceof Error ? err.message : 'Something went wrong'
  }
  finally {
    submitting.value = false
  }
}

async function onPaymentSubmit() {
  if (!stripe || !cardElement || !clientSecret.value) return

  submitting.value = true
  submitError.value = ''

  try {
    const { error } = await stripe.confirmCardPayment(clientSecret.value, {
      payment_method: { card: cardElement },
    })

    if (error) {
      submitError.value = error.message ?? 'Payment failed'
    }
    else {
      await navigateTo(localePath('/checkout/success'))
    }
  }
  catch (err: unknown) {
    submitError.value = err instanceof Error ? err.message : 'Something went wrong'
  }
  finally {
    submitting.value = false
  }
}

function goBackToForm() {
  step.value = 'form'
  cardElement?.destroy()
  cardElement = null
  clientSecret.value = ''
  submitError.value = ''
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold">
      {{ t('postJob.title') }}
    </h1>
    <p class="mt-2 text-[var(--color-text-muted)]">
      {{ t('postJob.subtitle') }}
    </p>

    <div v-if="step === 'form'" class="mt-8">
      <form class="space-y-6" @submit.prevent="onFormSubmit">
        <div>
          <UiAppInput
            id="company-name"
            v-model="form.companyName"
            :label="t('postJob.companyName')"
            :placeholder="t('postJob.companyName')"
          />
          <p v-if="getFieldError('companyName')" class="mt-1 text-sm text-[var(--color-error)]">
            {{ getFieldError('companyName') }}
          </p>
        </div>

        <div>
          <UiAppInput
            id="job-title"
            v-model="form.title"
            :label="t('postJob.jobTitle')"
            :placeholder="t('postJob.jobTitle')"
          />
          <p v-if="getFieldError('title')" class="mt-1 text-sm text-[var(--color-error)]">
            {{ getFieldError('title') }}
          </p>
        </div>

        <div>
          <label for="description" class="mb-1 block text-sm font-medium text-[var(--color-text)]">
            {{ t('postJob.description') }}
          </label>
          <textarea
            id="description"
            v-model="form.descriptionMarkdown"
            rows="8"
            :placeholder="t('postJob.description')"
            class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
          />
          <p v-if="getFieldError('descriptionMarkdown')" class="mt-1 text-sm text-[var(--color-error)]">
            {{ getFieldError('descriptionMarkdown') }}
          </p>
        </div>

        <UiAppInput
          id="location"
          v-model="form.location"
          :label="t('postJob.location')"
          :placeholder="t('postJob.location')"
        />

        <div class="grid gap-4 sm:grid-cols-3">
          <UiAppSelect
            id="remote-type"
            v-model="form.remote"
            :label="t('postJob.remoteType')"
            :options="translatedRemoteOptions"
          />
          <UiAppSelect
            id="employment-type"
            v-model="form.employmentType"
            :label="t('postJob.employmentType')"
            :options="translatedEmploymentOptions"
          />
          <UiAppSelect
            id="seniority"
            v-model="form.seniority"
            :label="t('postJob.seniority')"
            :options="translatedSeniorityOptions"
          />
        </div>

        <div>
          <UiAppInput
            id="tags"
            v-model="form.tags"
            :label="t('postJob.tags')"
            :placeholder="t('postJob.tags')"
          />
          <p v-if="getFieldError('tags')" class="mt-1 text-sm text-[var(--color-error)]">
            {{ getFieldError('tags') }}
          </p>
        </div>

        <fieldset>
          <legend class="mb-2 text-sm font-medium text-[var(--color-text)]">
            {{ t('postJob.salaryRange') }}
          </legend>
          <div class="grid gap-4 sm:grid-cols-3">
            <div>
              <label for="salary-min" class="mb-1 block text-sm text-[var(--color-text-muted)]">
                {{ t('postJob.salaryMin') }}
              </label>
              <input
                id="salary-min"
                v-model.number="form.salaryMin"
                type="number"
                min="0"
                class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
              />
            </div>
            <div>
              <label for="salary-max" class="mb-1 block text-sm text-[var(--color-text-muted)]">
                {{ t('postJob.salaryMax') }}
              </label>
              <input
                id="salary-max"
                v-model.number="form.salaryMax"
                type="number"
                min="0"
                class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
              />
            </div>
            <UiAppSelect
              id="salary-currency"
              v-model="form.salaryCurrency"
              :label="t('postJob.currency')"
              :options="currencyOptions"
              :placeholder="t('postJob.currency')"
            />
          </div>
        </fieldset>

        <div>
          <UiAppInput
            id="apply-url"
            v-model="form.applyUrl"
            :label="t('postJob.applyUrl')"
            placeholder="https://"
            type="url"
          />
          <p v-if="getFieldError('applyUrl')" class="mt-1 text-sm text-[var(--color-error)]">
            {{ getFieldError('applyUrl') }}
          </p>
        </div>

        <p v-if="submitError" class="text-sm text-[var(--color-error)]" role="alert">
          {{ submitError }}
        </p>

        <UiAppButton
          type="submit"
          size="lg"
          class="w-full"
          :disabled="submitting"
        >
          <template v-if="submitting">
            {{ t('common.loading') }}
          </template>
          <template v-else>
            {{ t('postJob.submit') }}
          </template>
        </UiAppButton>
      </form>
    </div>

    <div v-else-if="step === 'payment'" class="mt-8">
      <div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-xl font-semibold">
            Payment
          </h2>
          <span class="text-lg font-bold text-[var(--color-primary)]">$49.00</span>
        </div>

        <div class="mb-4 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-4 text-sm text-[var(--color-text-muted)]">
          <p class="font-medium text-[var(--color-text)]">
            {{ form.title }}
          </p>
          <p>{{ form.companyName }} &middot; {{ form.location }}</p>
        </div>

        <form @submit.prevent="onPaymentSubmit">
          <label for="card-element" class="mb-2 block text-sm font-medium text-[var(--color-text)]">
            Card details
          </label>
          <div
            id="card-element"
            ref="cardMountRef"
            class="rounded-md border border-[var(--color-border)] bg-white p-3"
          />

          <p v-if="submitError" class="mt-3 text-sm text-[var(--color-error)]" role="alert">
            {{ submitError }}
          </p>

          <div class="mt-6 flex gap-3">
            <UiAppButton
              type="button"
              variant="secondary"
              size="lg"
              @click="goBackToForm"
            >
              Back
            </UiAppButton>
            <UiAppButton
              type="submit"
              size="lg"
              class="flex-1"
              :disabled="submitting"
            >
              <template v-if="submitting">
                Processing...
              </template>
              <template v-else>
                Pay $49.00
              </template>
            </UiAppButton>
          </div>
        </form>
      </div>

      <p class="mt-4 text-center text-xs text-[var(--color-text-muted)]">
        Test mode — use card 4242 4242 4242 4242, any future expiry, any CVC
      </p>
    </div>
  </div>
</template>
