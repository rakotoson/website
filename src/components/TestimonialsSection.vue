<script setup>
import { useI18n } from 'vue-i18n';
import SectionHeader from '@/components/SectionHeader.vue';

// Hidden until src/data/portfolio.js -> testimonials.items holds real quotes.
defineProps({
  data: {
    type: Object,
    required: true
  }
});

const { t, locale } = useI18n();
const localized = (value) => (value && typeof value === 'object' ? value[locale.value] ?? value.en : value);
</script>

<template>
  <section v-if="data.items.length" id="testimonials" class="tone-brand scroll-mt-16">
    <div class="shell py-20 sm:py-28">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <SectionHeader :eyebrow="t('testimonials.eyebrow')" :title="t('testimonials.title')" />
        <div v-if="data.rating" class="shrink-0">
          <p class="figure">{{ data.rating.score }}<span class="text-accent">/{{ data.rating.outOf }}</span></p>
          <p class="mt-2 font-mono text-xs text-fg-subtle">
            {{ t('testimonials.rating', { score: data.rating.score, outOf: data.rating.outOf, source: data.rating.source }) }}
          </p>
        </div>
      </div>

      <div class="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <figure v-for="(item, index) in data.items" :key="index" class="glass-card rounded-lg p-7 flex flex-col">
          <blockquote class="text-lg leading-snug tracking-[-0.01em]">“{{ localized(item.quote) }}”</blockquote>
          <figcaption class="mt-auto pt-8 border-t border-line">
            <p class="font-medium">{{ item.name }}</p>
            <p class="text-sm text-fg-subtle">
              {{ localized(item.role) }}<template v-if="item.company"> · {{ item.company }}</template>
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
