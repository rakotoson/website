<script setup>
import { useI18n } from 'vue-i18n';
import SectionHeader from '@/components/SectionHeader.vue';

defineProps({
  // [{ id, value }] — value like "100k+" or "95%"
  items: {
    type: Array,
    required: true
  },
  startYear: {
    type: Number,
    required: true
  }
});

const { t } = useI18n();

// "100k+" -> ["100k", "+"]: the unit is shown in the accent color.
const split = (value) => {
  const match = String(value).match(/^([\d.,\s]+k?)(.*)$/i);
  return match ? [match[1], match[2]] : [value, ''];
};
</script>

<template>
  <section class="tone-paper">
    <div class="shell py-20 sm:py-28">
      <SectionHeader :eyebrow="t('figures.eyebrow')" :title="t('figures.title')" />

      <dl class="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        <div v-for="item in items" :key="item.id" class="flex flex-col border-t border-line pt-6">
          <dt class="order-2 mt-4 text-fg-muted leading-snug">{{ t(`figures.${item.id}.label`) }}</dt>
          <dd class="order-1 figure">
            {{ split(item.value)[0] }}<span class="text-accent">{{ split(item.value)[1] }}</span>
          </dd>
          <dd class="order-3 mt-3 font-mono text-xs text-fg-subtle">
            {{ t(`figures.${item.id}.context`, { year: startYear }) }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
