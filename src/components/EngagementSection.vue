<script setup>
import { useI18n } from 'vue-i18n';
import { Check } from 'lucide-vue-next';
import SectionHeader from '@/components/SectionHeader.vue';

defineEmits(['get-in-touch']);

const { t } = useI18n();

const offers = ['fixed', 'daily'];
const points = ['p1', 'p2', 'p3'];
</script>

<template>
  <section id="engagement" class="tone-paper bg-gradient-soft scroll-mt-16">
    <div class="shell py-20 sm:py-28">
      <SectionHeader :eyebrow="t('engagement.eyebrow')" :title="t('engagement.title')" />

      <div class="mt-14 grid md:grid-cols-2 gap-4">
        <article v-for="offer in offers" :key="offer" class="glass rounded-lg p-7 sm:p-9 flex flex-col">
          <span class="chip self-start">{{ t(`engagement.${offer}.label`) }}</span>
          <h3 class="mt-8 text-4xl sm:text-5xl font-medium tracking-[-0.04em] leading-[0.93]">
            {{ t(`engagement.${offer}.title`) }}
          </h3>
          <p class="mt-4 text-fg-muted leading-relaxed">{{ t(`engagement.${offer}.description`) }}</p>

          <ul class="mt-8 pt-8 space-y-3 border-t border-line">
            <li v-for="point in points" :key="point" class="flex gap-3">
              <Check class="w-4 h-4 mt-1 shrink-0 text-accent" aria-hidden="true" />
              <span>{{ t(`engagement.${offer}.points.${point}`) }}</span>
            </li>
          </ul>

          <div class="mt-auto pt-10 flex flex-wrap items-center justify-between gap-4">
            <p class="text-xl font-medium tracking-[-0.02em]">{{ t(`engagement.${offer}.price`) }}</p>
            <button class="btn btn-cta" @click="$emit('get-in-touch')">{{ t('actions.getInTouch') }}</button>
          </div>
        </article>
      </div>

      <p class="mt-6 text-sm text-fg-muted">{{ t('engagement.note') }}</p>
    </div>
  </section>
</template>
