<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-6">
        <NuxtLink
          :to="localePath('/')"
          class="text-xl font-bold tracking-tight"
          aria-label="JobBoard Home"
        >
          Job<span class="text-[var(--color-primary)]">Board</span>
        </NuxtLink>

        <nav :aria-label="t('nav.jobs')" class="hidden sm:block">
          <ul class="flex items-center gap-4" role="list">
            <li>
              <NuxtLink
                :to="localePath('/jobs')"
                class="text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {{ t('nav.jobs') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/post-job')"
                class="rounded-md bg-[var(--color-primary)] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                {{ t('nav.postJob') }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <LayoutLangSwitcher />
        <LayoutThemeToggle />
      </div>
    </div>
  </header>
</template>
