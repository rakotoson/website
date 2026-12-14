<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { onScroll } from '@/lib/smoothScroll';

const props = defineProps({
  eyebrow: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  intro: {
    type: String,
    default: ''
  },
  items: {
    type: Array,
    required: true
  }
});

// Stack mode: the title stays pinned under the nav and each card sticks a little lower than
// the previous one, so the cards pile up as you scroll. Styles are in style.css ("EXPERIENCE STACK").
// It only turns on when the title plus the whole pile fit on the screen; otherwise the cards
// are a plain list.
const STACK_GAP = 14; // px each card sticks below the previous one
const HEAD_GAP = 24; // px between the pinned title and the first card
const BOTTOM_ROOM = 24; // px kept free under the pile
const wideQuery = window.matchMedia('(min-width: 48rem)');

const headEl = ref(null);
const listEl = ref(null);
const progressEl = ref(null);
const stacked = ref(false);
const active = ref(0);
let geometry = { cardH: 0, stackTop: 0 };

const pad = (n) => String(n).padStart(2, '0');
const counter = computed(() => `${pad(active.value + 1)} / ${pad(props.items.length)}`);
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const cardEls = () => (listEl.value ? Array.from(listEl.value.children) : []);

// Decides whether the pile fits and sets its geometry. Runs on mount, resize, font load and
// content change (locale), never while scrolling.
function measure() {
  const list = listEl.value;
  const head = headEl.value;
  const cards = cardEls();
  if (!list || !head || !cards.length) return;

  // Cards share the height of the tallest one, so a tall card never shows under a short one.
  list.style.removeProperty('--card-h');
  const cardH = Math.max(...cards.map((el) => el.offsetHeight));
  const headTop = parseFloat(getComputedStyle(head).top) || 0;
  const stackTop = headTop + head.offsetHeight + HEAD_GAP;
  const needed = stackTop + (cards.length - 1) * STACK_GAP + cardH + BOTTOM_ROOM;

  stacked.value = wideQuery.matches && needed <= window.innerHeight;
  geometry = { cardH, stackTop };

  if (stacked.value) {
    list.style.setProperty('--card-h', `${cardH}px`);
    list.style.setProperty('--stack-top', `${stackTop}px`);
    list.style.setProperty('--stack-gap', `${STACK_GAP}px`);
  }
  nextTick(update);
}

// Runs on every Lenis scroll frame: how far each card has slid over the previous one drives
// the depth (scale and dim) of the cards beneath, the counter and the progress line.
function update() {
  const list = listEl.value;
  const cards = cardEls();
  if (!stacked.value || !list || !cards.length) return;

  const box = list.getBoundingClientRect();
  if (box.bottom < 0 || box.top > window.innerHeight) return;

  const { cardH, stackTop } = geometry;
  const tops = cards.map((el) => el.getBoundingClientRect().top);

  // cover[i]: 0 while card i is below card i-1, 1 once it sits in its place on the pile.
  const cover = [0];
  for (let i = 1; i < cards.length; i++) {
    const start = stackTop + (i - 1) * STACK_GAP + cardH;
    const end = stackTop + i * STACK_GAP;
    cover.push(clamp01((start - tops[i]) / (start - end)));
  }

  let depth = 0;
  for (let i = cards.length - 1; i >= 0; i--) {
    cards[i].style.setProperty('--depth', depth.toFixed(3));
    depth += cover[i];
  }

  const done = cover.reduce((sum, value) => sum + value, 0);
  active.value = cover.filter((value) => value >= 0.5).length;
  if (progressEl.value) progressEl.value.style.transform = `scaleX(${(done + 1) / cards.length})`;
}

let frame = 0;
const scheduleMeasure = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(measure);
};

let stopScroll = () => {};

onMounted(() => {
  measure();
  stopScroll = onScroll(update);
  window.addEventListener('resize', scheduleMeasure);
  document.fonts?.ready.then(scheduleMeasure);
});

onBeforeUnmount(() => {
  stopScroll();
  cancelAnimationFrame(frame);
  window.removeEventListener('resize', scheduleMeasure);
});

watch(() => [props.items, props.title, props.intro], () => nextTick(scheduleMeasure));
</script>

<template>
  <div :data-stack="stacked ? 'on' : 'off'">
    <header ref="headEl" class="stack-head bg-surface pt-5">
      <div class="flex items-center justify-between gap-6">
        <p class="eyebrow">{{ eyebrow }}</p>
        <p class="stack-only font-mono text-xs leading-none text-fg-subtle tabular-nums" aria-hidden="true">
          {{ counter }}
        </p>
      </div>
      <h2 class="h-section mt-5">{{ title }}</h2>

      <div class="mt-6 h-px bg-line" aria-hidden="true">
        <div ref="progressEl" class="stack-only h-full origin-left bg-accent" style="transform: scaleX(0)"></div>
      </div>
    </header>

    <p v-if="intro" class="mt-6 max-w-2xl text-base sm:text-lg text-fg-muted leading-relaxed">{{ intro }}</p>

    <ol ref="listEl" class="mt-14 space-y-4">
      <li
        v-for="(exp, index) in items"
        :key="`${exp.company}-${exp.period}`"
        class="stack-card"
        :style="{ '--i': index }"
      >
        <article
          class="relative rounded-lg border border-line card-solid p-6 sm:p-8 lg:p-10 grid md:grid-cols-[200px_1fr] gap-5 md:gap-12"
        >
          <div class="flex flex-col">
            <p class="font-mono text-xs text-accent">{{ pad(index + 1) }}</p>
            <p class="mt-5 text-lg font-medium tracking-[-0.02em] leading-tight">{{ exp.company }}</p>
            <p class="text-sm text-fg-subtle">{{ exp.location }}</p>
            <p class="mt-3 md:mt-auto md:pt-6 font-mono text-xs text-fg-subtle">{{ exp.period }}</p>
          </div>

          <div>
            <h3 class="text-2xl sm:text-[1.75rem] font-medium tracking-[-0.03em] leading-[1.05]">{{ exp.role }}</h3>
            <ul v-if="exp.details" class="mt-5 space-y-2.5">
              <li
                v-for="(detail, detailIndex) in exp.details"
                :key="detailIndex"
                class="flex gap-3 text-fg-muted leading-relaxed"
              >
                <span class="mt-[0.8em] h-px w-3 shrink-0 bg-accent" aria-hidden="true"></span>
                <span>{{ detail }}</span>
              </li>
            </ul>
          </div>
        </article>
      </li>
    </ol>
  </div>
</template>
