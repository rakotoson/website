<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
});

const VISIBLE_COUNT = 4;
const showAll = ref(false);
const visibleItems = computed(() => (showAll.value ? props.items : props.items.slice(0, VISIBLE_COUNT)));
const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
  <div>
    <div class="grid sm:grid-cols-2 gap-4">
      <article
        v-for="(proj, index) in visibleItems"
        :key="index"
        class="glass-card rounded-lg p-6 sm:p-8 flex flex-col hover:border-accent transition-colors duration-200"
      >
        <p class="font-mono text-xs text-fg-subtle">{{ pad(index + 1) }} · {{ proj.company }}</p>
        <h3 class="mt-5 text-2xl font-medium tracking-[-0.03em] leading-[1.05]">{{ proj.title }}</h3>
        <p class="mt-3 text-fg-muted leading-relaxed">{{ proj.description }}</p>
        <ul class="mt-auto pt-7 flex flex-wrap gap-1.5">
          <li v-for="tech in proj.tech" :key="tech" class="chip">{{ tech }}</li>
        </ul>
      </article>
    </div>

    <button
      v-if="items.length > VISIBLE_COUNT"
      @click="showAll = !showAll"
      class="btn btn-ghost mt-8"
    >
      {{ showAll ? t('projectsSection.showLess') : t('projectsSection.showMore', { count: items.length - VISIBLE_COUNT }) }}
    </button>
  </div>
</template>
