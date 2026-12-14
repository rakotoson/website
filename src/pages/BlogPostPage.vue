<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ArrowLeft } from 'lucide-vue-next';
import { posts as postsData } from '@/data/blog';

const route = useRoute();
const { t, locale } = useI18n();
const post = computed(() => postsData[locale.value].find((p) => p.slug === route.params.slug));
</script>

<template>
  <div>
    <section class="tone-dark relative overflow-hidden">
      <div class="bg-hero-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>
      <div class="relative shell pt-32 sm:pt-40 pb-14 sm:pb-16">
        <router-link
          to="/blog"
          class="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors"
        >
          <ArrowLeft class="w-4 h-4" />
          {{ t('blog.backToBlog') }}
        </router-link>

        <template v-if="post">
          <h1 class="h-section mt-10 max-w-4xl">{{ post.title }}</h1>
          <div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span class="font-mono text-xs text-fg-subtle">{{ post.date }} · {{ post.readTime }}</span>
            <span v-for="tag in post.tags" :key="tag" class="chip">{{ tag }}</span>
          </div>
        </template>
        <h1 v-else class="h-section mt-10">{{ t('blog.notFound') }}</h1>
      </div>
    </section>

    <section v-if="post" class="tone-paper">
      <article class="shell py-14 sm:py-20">
        <div class="max-w-3xl space-y-6">
          <template v-for="(block, index) in post.blocks" :key="index">
            <p v-if="block.type === 'paragraph'" class="text-[17px] text-fg-muted leading-[1.7]">
              {{ block.text }}
            </p>
            <h2 v-else-if="block.type === 'heading'" class="pt-6 text-2xl sm:text-3xl font-medium tracking-[-0.03em] leading-[1.05]">
              {{ block.text }}
            </h2>
            <pre
              v-else-if="block.type === 'code'"
              class="rounded-lg border border-line bg-card p-5 font-mono text-[13px] leading-relaxed overflow-x-auto"
            ><code>{{ block.text }}</code></pre>
            <ul v-else-if="block.type === 'list'" class="space-y-2.5">
              <li
                v-for="(item, itemIndex) in block.items"
                :key="itemIndex"
                class="flex gap-3 text-fg-muted leading-relaxed"
              >
                <span class="mt-[0.8em] h-px w-3 shrink-0 bg-accent" aria-hidden="true"></span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </template>
        </div>
      </article>
    </section>
  </div>
</template>
