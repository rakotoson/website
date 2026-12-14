<script setup>
import { useI18n } from 'vue-i18n';
import { GithubIcon, LinkedinIcon, Download, MessageCircle, ArrowUpRight } from 'lucide-vue-next';
import { socials } from '@/data/portfolio';

const { t } = useI18n();

defineEmits(['get-in-touch']);

const downloadResume = () => {
  const link = document.createElement('a');
  link.href = '/cv_avotra.pdf';
  link.download = 'Avotra_Niaina_Rakotoson_Resume.pdf';
  link.click();
};

const iconLinks = [
  { href: socials.whatsapp, label: 'actions.chatWhatsapp', icon: MessageCircle },
  { href: socials.github, label: 'actions.github', icon: GithubIcon },
  { href: socials.linkedin, label: 'actions.linkedin', icon: LinkedinIcon }
];
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <button class="btn btn-cta" @click="$emit('get-in-touch')">
      {{ t('actions.getInTouch') }}
      <ArrowUpRight class="w-4 h-4" />
    </button>
    <button class="btn btn-ghost" @click="downloadResume">
      <Download class="w-4 h-4" />
      {{ t('actions.resume') }}
    </button>
    <div class="flex items-center gap-1 sm:ml-1">
      <a
        v-for="link in iconLinks"
        :key="link.href"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t(link.label)"
        class="w-10 h-10 inline-flex items-center justify-center rounded-full text-fg-muted hover:text-fg hover:bg-card transition-colors"
      >
        <component :is="link.icon" class="w-4 h-4" />
      </a>
    </div>
  </div>
</template>
