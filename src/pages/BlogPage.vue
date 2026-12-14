<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowRight } from 'lucide-vue-next';
import { posts as postsData } from '@/data/blog';

const { t, locale } = useI18n();
const posts = computed(() => postsData[locale.value]);
</script>

<template>
  <div>
    <section class="tone-dark relative overflow-hidden">
      <div class="bg-hero-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>
      <div class="relative shell pt-36 sm:pt-44 pb-16 sm:pb-20">
        <p class="eyebrow">{{ t('blog.heading') }}</p>
        <h1 class="h-display mt-5 max-w-3xl">{{ t('blog.title') }}</h1>
        <p class="mt-6 max-w-xl text-lg text-fg-muted leading-relaxed">{{ t('blog.intro') }}</p>
      </div>
    </section>

    <section class="tone-paper">
      <div class="shell py-16 sm:py-24 grid md:grid-cols-2 gap-4">
        <router-link
          v-for="post in posts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="group rounded-lg border border-line bg-card p-6 sm:p-8 flex flex-col hover:border-accent transition-colors duration-200"
        >
          <p class="font-mono text-xs text-fg-subtle">{{ post.date }} · {{ post.readTime }}</p>
          <h2 class="mt-5 text-2xl font-medium tracking-[-0.03em] leading-[1.05]">{{ post.title }}</h2>
          <p class="mt-3 text-fg-muted leading-relaxed">{{ post.excerpt }}</p>

          <div class="mt-auto pt-8 flex flex-wrap items-center justify-between gap-4">
            <ul class="flex flex-wrap gap-1.5">
              <li v-for="tag in post.tags" :key="tag" class="chip">{{ tag }}</li>
            </ul>
            <span class="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              {{ t('blog.readMore') }}
              <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>
