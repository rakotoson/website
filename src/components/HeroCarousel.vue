<script setup>
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowLeft, ArrowRight } from 'lucide-vue-next';

const props = defineProps({
  // [{ key, icon, title, text }]
  slides: {
    type: Array,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  interval: {
    type: Number,
    default: 6500
  }
});

const { t } = useI18n();
const index = ref(0);
const hovered = ref(false);
const focused = ref(false);
const reducedMotion = ref(false);
// Autoplay stops while the visitor reads or interacts, and never starts with reduced motion.
const paused = computed(() => hovered.value || focused.value || reducedMotion.value);

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
});

const pad = (n) => String(n).padStart(2, '0');
const go = (i) => {
  index.value = (i + props.slides.length) % props.slides.length;
};
const next = () => go(index.value + 1);
const prev = () => go(index.value - 1);
</script>

<template>
  <div
    class="glass-card rounded-lg p-6 sm:p-8"
    role="region"
    aria-roledescription="carousel"
    :aria-label="label"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="focused = false"
  >
    <div class="flex items-center justify-between gap-4">
      <p class="eyebrow">{{ label }}</p>
      <div class="flex items-center gap-3">
        <p class="font-mono text-xs text-fg-subtle tabular-nums" aria-hidden="true">
          <span class="text-fg">{{ pad(index + 1) }}</span>/{{ pad(slides.length) }}
        </p>
        <button class="btn btn-ghost btn-sm btn-icon w-9" :aria-label="t('hero.previous')" @click="prev">
          <ArrowLeft class="w-4 h-4" />
        </button>
        <button class="btn btn-ghost btn-sm btn-icon w-9" :aria-label="t('hero.next')" @click="next">
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Slides share one grid cell, so the panel keeps the height of the tallest -->
    <div class="grid mt-10 sm:mt-14" :aria-live="paused ? 'polite' : 'off'">
      <article
        v-for="(slide, i) in slides"
        :key="slide.key"
        class="[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out"
        :class="i === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'"
        :aria-hidden="i !== index"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${slides.length}`"
      >
        <component :is="slide.icon" class="w-6 h-6 text-accent" />
        <h2 class="mt-5 text-2xl sm:text-[1.75rem] font-medium tracking-[-0.03em] leading-[1.05]">{{ slide.title }}</h2>
        <p class="mt-4 text-fg-muted leading-relaxed">{{ slide.text }}</p>
      </article>
    </div>

    <div class="mt-10 sm:mt-14 grid gap-2" :style="{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }">
      <button
        v-for="(slide, i) in slides"
        :key="slide.key"
        class="group py-2"
        :aria-label="t('hero.goTo', { n: i + 1 })"
        :aria-current="i === index"
        @click="go(i)"
      >
        <span class="block h-0.5 rounded-full bg-line overflow-hidden transition-transform duration-200 group-hover:scale-y-200">
          <span v-if="i < index" class="block h-full bg-fg"></span>
          <span
            v-else-if="i === index"
            :key="index"
            class="carousel-fill block h-full bg-fg"
            :style="{ '--carousel-duration': `${interval}ms`, animationPlayState: paused ? 'paused' : 'running' }"
            @animationend="next"
          ></span>
        </span>
      </button>
    </div>
  </div>
</template>
