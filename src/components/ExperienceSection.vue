<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <ol class="border-t border-line">
    <li
      v-for="(exp, index) in items"
      :key="index"
      class="grid md:grid-cols-[220px_1fr] gap-4 md:gap-12 py-9 sm:py-11 border-b border-line"
    >
      <div>
        <p class="font-mono text-xs text-fg-subtle">{{ exp.period }}</p>
        <p class="mt-3 font-medium">{{ exp.company }}</p>
        <p class="text-sm text-fg-subtle">{{ exp.location }}</p>
      </div>

      <div>
        <h3 class="text-2xl font-medium tracking-[-0.03em] leading-[1.05]">{{ exp.role }}</h3>
        <ul v-if="exp.details" class="mt-5 space-y-2.5">
          <li
            v-for="(detail, detailIndex) in exp.details"
            :key="detailIndex"
            class="flex gap-3 text-fg-muted leading-relaxed"
          >
            <span class="mt-[0.8em] h-px w-3 shrink-0 bg-accent" aria-hidden="true"></span>
            <span>{{ detail }}</span>
          </li>
        </ul>
      </div>
    </li>
  </ol>
</template>
