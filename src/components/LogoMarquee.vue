<script setup>
import { computed } from 'vue';

const props = defineProps({
  // [{ name, logo?, wordmark? }]
  items: {
    type: Array,
    required: true
  },
  label: {
    type: String,
    required: true
  }
});

// Doubled list + translateX(-50%) loops seamlessly; each item carries its own right padding so both halves are equal.
const looped = computed(() => [...props.items, ...props.items]);
const duration = computed(() => `${props.items.length * 3.5}s`);
</script>

<template>
  <div class="border-t border-line">
    <div class="shell py-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
      <p class="eyebrow text-fg-subtle shrink-0">{{ label }}</p>

      <div class="marquee-mask overflow-hidden flex-1 min-w-0">
        <ul
          class="marquee-track flex w-max items-center hover:[animation-play-state:paused]"
          :style="{ '--marquee-duration': duration }"
        >
          <li
            v-for="(client, i) in looped"
            :key="i"
            :aria-hidden="i >= items.length"
            class="pr-14 flex items-center gap-2.5 text-fg-subtle hover:text-fg transition-colors"
          >
            <!-- The invisible image gives the box the logo's width; the mark paints it in the text color -->
            <span
              v-if="client.logo"
              class="relative flex shrink-0"
              :class="client.wordmark ? 'h-9' : 'h-7'"
              aria-hidden="true"
            >
              <img :src="client.logo" alt="" decoding="async" class="h-full w-auto invisible" />
              <span class="logo-mark absolute inset-0" :style="{ '--mark': `url(${client.logo})` }"></span>
            </span>
            <span
              :class="client.logo && client.wordmark ? 'sr-only' : 'text-lg font-semibold tracking-[-0.03em] whitespace-nowrap'"
            >
              {{ client.name }}
            </span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
