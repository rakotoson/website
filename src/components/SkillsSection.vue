<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  skills: {
    type: Object,
    required: true
  }
});

const { t } = useI18n();

const pad = (n) => String(n).padStart(2, '0');

// Fill the grid without holes: on large screens a 6-column grid where the first
// cards span 3 columns and the rest span 2; on small screens the last card of
// an odd list spans the full width.
const categories = computed(() => {
  const entries = Object.entries(props.skills);
  const wide = entries.length % 3 === 2 ? 2 : entries.length % 3 === 1 ? 4 : 0;
  return entries.map(([key, values], index) => ({
    key,
    values,
    index,
    span: [
      index < wide ? 'lg:col-span-3' : 'lg:col-span-2',
      entries.length % 2 === 1 && index === entries.length - 1 ? 'sm:col-span-2' : ''
    ]
  }));
});
</script>

<template>
  <div class="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
    <article
      v-for="category in categories"
      :key="category.key"
      class="rounded-lg border border-line bg-card p-6 sm:p-7 flex flex-col"
      :class="category.span"
    >
      <div class="flex items-baseline justify-between gap-4">
        <h3 class="h-card">{{ t(`skillCategories.${category.key}`) }}</h3>
        <span class="font-mono text-xs text-fg-subtle">{{ pad(category.index + 1) }}</span>
      </div>
      <ul class="mt-6 flex flex-wrap gap-1.5">
        <li v-for="skill in category.values" :key="skill" class="chip">{{ skill }}</li>
      </ul>
    </article>
  </div>
</template>
