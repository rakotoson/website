<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Network, Layers, Bot, MapPin } from 'lucide-vue-next';
import ActionButtons from '@/components/ActionButtons.vue';
import HeroCarousel from '@/components/HeroCarousel.vue';
import LogoMarquee from '@/components/LogoMarquee.vue';

defineProps({
  contactInfo: {
    type: Object,
    required: true
  },
  yearsOfExperience: {
    type: Number,
    required: true
  },
  clients: {
    type: Array,
    required: true
  }
});

defineEmits(['get-in-touch']);

const { t } = useI18n();

const slides = computed(() =>
  [
    { key: 'architecture', icon: Network },
    { key: 'fullstack', icon: Layers },
    { key: 'automation', icon: Bot }
  ].map((slide) => ({
    ...slide,
    title: t(`offerings.${slide.key}.title`),
    text: t(`offerings.${slide.key}.description`)
  }))
);
</script>

<template>
  <section id="top" class="tone-dark relative overflow-hidden">
    <div class="bg-hero-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>

    <div class="relative shell pt-32 sm:pt-40 pb-16 sm:pb-20">
      <div class="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-end">
        <div>
          <p class="inline-flex items-center gap-2.5 rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted">
            <span class="status-dot" aria-hidden="true"></span>
            {{ t('hero.status') }}
          </p>
          <p class="eyebrow mt-8">{{ t('hero.title') }}</p>
          <h1 class="h-display mt-4 text-balance">Avotra Niaina Rakotoson</h1>
          <p class="mt-6 max-w-xl text-lg text-fg-muted leading-relaxed">
            {{ t('hero.lead', { years: yearsOfExperience }) }}
          </p>

          <ActionButtons class="mt-9" @get-in-touch="$emit('get-in-touch')" />

          <p class="mt-7 flex items-center gap-2 font-mono text-xs text-fg-subtle">
            <MapPin class="w-3.5 h-3.5 shrink-0" />
            {{ contactInfo.location }}
          </p>
        </div>

        <HeroCarousel :slides="slides" :label="t('hero.carouselLabel')" />
      </div>
    </div>

    <LogoMarquee class="relative" :items="clients" :label="t('clients.label')" />
  </section>
</template>
