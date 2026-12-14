<script setup>
import { useI18n } from 'vue-i18n';
import { ArrowLeft } from 'lucide-vue-next';

const { t } = useI18n();
</script>

<template>
  <section class="tone-dark relative overflow-hidden min-h-[80svh] flex items-center">
    <div class="bg-hero-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>
    <div class="relative shell py-36">
      <p class="eyebrow">404</p>
      <h1 class="h-display mt-5 max-w-2xl">{{ t('notFound.message') }}</h1>
      <router-link to="/" class="btn btn-ghost mt-10">
        <ArrowLeft class="w-4 h-4" />
        {{ t('blog.backToHome') }}
      </router-link>
    </div>
  </section>
</template>
