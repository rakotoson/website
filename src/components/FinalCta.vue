<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowUpRight } from 'lucide-vue-next';

defineEmits(['get-in-touch']);

const { t } = useI18n();

// "Idea → Reality." : the arrow is drawn in the accent color.
const parts = computed(() => t('finalCta.title').split('→'));
</script>

<template>
  <section class="tone-dark relative overflow-hidden">
    <div class="bg-hero-glow absolute inset-0 rotate-180 pointer-events-none" aria-hidden="true"></div>

    <div class="relative shell py-24 sm:py-36 flex flex-col items-center text-center">
      <p class="eyebrow">{{ t('finalCta.eyebrow') }}</p>
      <h2 class="h-display mt-5">
        <template v-if="parts.length === 2">
          {{ parts[0] }}<span class="text-accent">→</span>{{ parts[1] }}
        </template>
        <template v-else>{{ t('finalCta.title') }}</template>
      </h2>
      <p class="mt-6 max-w-md text-lg text-fg-muted leading-relaxed">{{ t('finalCta.text') }}</p>
      <button class="btn btn-cta mt-10" @click="$emit('get-in-touch')">
        {{ t('actions.getInTouch') }}
        <ArrowUpRight class="w-4 h-4" />
      </button>
    </div>
  </section>
</template>
