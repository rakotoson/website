<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Plus } from 'lucide-vue-next';
import SectionHeader from '@/components/SectionHeader.vue';

const { t } = useI18n();

// Question keys in i18n: faq.items.<key>.q / .a
const questions = ['remote', 'billing', 'stack', 'legacy', 'ai'];
const open = ref(null);

const toggle = (key) => {
  open.value = open.value === key ? null : key;
};
</script>

<template>
  <section id="faq" class="tone-paper scroll-mt-16">
    <div class="shell py-20 sm:py-28 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
      <SectionHeader :eyebrow="t('faq.eyebrow')" :title="t('faq.title')" />

      <div class="border-t border-line">
        <div v-for="key in questions" :key="key" class="border-b border-line">
          <h3>
            <button
              :id="`faq-${key}-trigger`"
              class="w-full flex items-center justify-between gap-6 py-6 text-left text-lg sm:text-xl font-medium tracking-[-0.02em] transition-colors hover:text-accent"
              :aria-expanded="open === key"
              :aria-controls="`faq-${key}-panel`"
              @click="toggle(key)"
            >
              {{ t(`faq.items.${key}.q`) }}
              <Plus
                class="w-5 h-5 shrink-0 text-accent transition-transform duration-300"
                :class="{ 'rotate-45': open === key }"
                aria-hidden="true"
              />
            </button>
          </h3>
          <div
            :id="`faq-${key}-panel`"
            role="region"
            :aria-labelledby="`faq-${key}-trigger`"
            class="accordion-panel"
            :data-open="open === key"
            :inert="open !== key"
          >
            <div>
              <p class="pb-6 pr-10 text-fg-muted leading-relaxed">{{ t(`faq.items.${key}.a`) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
