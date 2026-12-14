<script setup>
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import NavBar from '@/components/NavBar.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import ContactModal from '@/components/ContactModal.vue';
import { useContactModal } from '@/composables/useContactModal';
import { getMeta, getPostMeta } from '@/seo';
import { applyMeta } from '@/head';

const { locale } = useI18n();
const route = useRoute();
const { isOpen: contactOpen, closeContact } = useContactModal();

watch(locale, (value) => { document.documentElement.lang = value; }, { immediate: true });

watch(
  [() => route.path, locale],
  () => {
    applyMeta(route.name === 'blog-post' ? getPostMeta(route.params.slug, locale.value) : getMeta(route.path));
  },
  { immediate: true }
);

// The inline script in index.html sets the class before first paint, so there is no flash.
const isDark = ref(document.documentElement.classList.contains('dark'));

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle('dark', isDark.value);
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
};
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavBar :is-dark="isDark" @toggle-theme="toggleTheme" />
    <main class="flex-1">
      <router-view />
    </main>
    <SiteFooter />
    <ContactModal :show="contactOpen" @close="closeContact" />
  </div>
</template>
