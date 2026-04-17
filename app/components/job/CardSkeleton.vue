<template>
  <div
    class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
    aria-hidden="true"
  >
    <div class="flex items-start gap-4">
      <UiSkeleton class="hidden size-12 shrink-0 sm:block" />
      <div class="min-w-0 flex-1 space-y-3">
        <UiSkeleton class="h-5 w-3/4" />
        <UiSkeleton class="h-4 w-1/2" />
        <div class="flex gap-2">
          <UiSkeleton class="h-5 w-16 rounded-full" />
          <UiSkeleton class="h-5 w-16 rounded-full" />
          <UiSkeleton class="h-5 w-20 rounded-full" />
        </div>
        <div class="flex gap-1.5">
          <UiSkeleton class="h-5 w-12 rounded-md" />
          <UiSkeleton class="h-5 w-16 rounded-md" />
          <UiSkeleton class="h-5 w-14 rounded-md" />
        </div>
        <UiSkeleton class="h-3 w-24" />
      </div>
    </div>
  </div>
</template>
