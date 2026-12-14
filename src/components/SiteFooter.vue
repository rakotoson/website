<script setup>
import { useI18n } from 'vue-i18n';
import { socials } from '@/data/portfolio';

const { t } = useI18n();
const year = new Date().getFullYear();
</script>

<template>
  <footer class="tone-deep">
    <div class="shell py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
      <div>
        <router-link to="/" class="text-lg font-medium tracking-[-0.03em]">
          avotra<sup class="text-[10px] text-accent">&reg;</sup>
        </router-link>
        <p class="mt-1 text-sm text-fg-subtle">{{ t('hero.title') }}</p>
      </div>

      <nav class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted" aria-label="Footer">
        <router-link to="/blog" class="hover:text-fg transition-colors">{{ t('nav.blog') }}</router-link>
        <a :href="socials.github" target="_blank" rel="noopener noreferrer" class="hover:text-fg transition-colors">GitHub</a>
        <a :href="socials.linkedin" target="_blank" rel="noopener noreferrer" class="hover:text-fg transition-colors">LinkedIn</a>
        <a :href="socials.whatsapp" target="_blank" rel="noopener noreferrer" class="hover:text-fg transition-colors">WhatsApp</a>
      </nav>

      <p class="font-mono text-xs text-fg-subtle">&copy; {{ year }} {{ t('footer.copyright') }}</p>
    </div>
  </footer>
</template>
