<script setup>
import { ref, computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { Sun, Moon, Menu, X } from 'lucide-vue-next';
import { useContactModal } from '@/composables/useContactModal';
import { scrollToTarget } from '@/lib/smoothScroll';

defineProps({
  isDark: {
    type: Boolean,
    required: true
  }
});

defineEmits(['toggle-theme']);

const { t, locale } = useI18n();
const route = useRoute();
const { openContact } = useContactModal();
const menuOpen = ref(false);

const links = computed(() => [
  { label: t('nav.experience'), to: { path: '/', hash: '#experience' } },
  { label: t('nav.projects'), to: { path: '/', hash: '#projects' } },
  { label: t('nav.skills'), to: { path: '/', hash: '#skills' } },
  { label: t('nav.engagement'), to: { path: '/', hash: '#engagement' } },
  { label: t('nav.faq'), to: { path: '/', hash: '#faq' } },
  { label: t('nav.blog'), to: { path: '/blog' } }
]);

// The router skips a link to the hash already in the URL, so scroll by hand on the home page.
const onLinkClick = (link) => {
  menuOpen.value = false;
  if (link.to.hash && route.path === '/') scrollToTarget(link.to.hash);
};

const onContact = () => {
  menuOpen.value = false;
  openContact();
};

const setLocale = (value) => {
  locale.value = value;
  localStorage.setItem('locale', value);
};

watch(() => route.fullPath, () => {
  menuOpen.value = false;
});
</script>

<template>
  <header class="tone-dark glass fixed top-0 inset-x-0 z-50 border-x-0 border-t-0">
    <div class="shell h-16 flex items-center justify-between gap-6">
      <router-link to="/" class="text-[17px] font-medium tracking-[-0.03em] shrink-0">
        avotra<sup class="text-[10px] text-accent">&reg;</sup>
      </router-link>

      <nav class="hidden lg:flex items-center gap-7 text-sm text-fg-muted" aria-label="Main">
        <router-link
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="hover:text-fg transition-colors"
          @click="onLinkClick(link)"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <div class="hidden sm:flex items-center rounded-full border border-line p-0.5 font-mono text-[11px]">
          <button
            v-for="code in ['en', 'fr']"
            :key="code"
            @click="setLocale(code)"
            class="px-2.5 py-1 rounded-full uppercase transition-colors"
            :class="locale === code ? 'bg-fg text-surface' : 'text-fg-muted hover:text-fg'"
            :aria-pressed="locale === code"
            :aria-label="code === 'en' ? 'English' : 'Français'"
          >
            {{ code }}
          </button>
        </div>

        <button
          @click="$emit('toggle-theme')"
          class="hidden sm:inline-flex btn btn-ghost btn-sm btn-icon w-9"
          :title="isDark ? t('theme.toLight') : t('theme.toDark')"
          :aria-label="isDark ? t('theme.toLight') : t('theme.toDark')"
        >
          <Sun v-if="isDark" class="w-4 h-4" />
          <Moon v-else class="w-4 h-4" />
        </button>

        <button class="btn btn-cta btn-sm" @click="onContact">
          {{ t('actions.getInTouch') }}
        </button>

        <button
          class="lg:hidden btn btn-ghost btn-sm btn-icon w-9"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" class="w-4 h-4" />
          <Menu v-else class="w-4 h-4" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="lg:hidden border-t border-line">
        <nav class="shell py-3 flex flex-col" aria-label="Main">
          <router-link
            v-for="link in links"
            :key="link.label"
            :to="link.to"
            class="py-3 text-2xl font-medium tracking-[-0.03em] border-b border-line last:border-b-0"
            @click="onLinkClick(link)"
          >
            {{ link.label }}
          </router-link>

          <div class="sm:hidden flex items-center gap-2 pt-4 pb-2">
            <div class="flex items-center rounded-full border border-line p-0.5 font-mono text-[11px]">
              <button
                v-for="code in ['en', 'fr']"
                :key="code"
                @click="setLocale(code)"
                class="px-2.5 py-1 rounded-full uppercase transition-colors"
                :class="locale === code ? 'bg-fg text-surface' : 'text-fg-muted hover:text-fg'"
                :aria-pressed="locale === code"
                :aria-label="code === 'en' ? 'English' : 'Français'"
              >
                {{ code }}
              </button>
            </div>
            <button
              @click="$emit('toggle-theme')"
              class="btn btn-ghost btn-sm btn-icon w-9"
              :aria-label="isDark ? t('theme.toLight') : t('theme.toDark')"
            >
              <Sun v-if="isDark" class="w-4 h-4" />
              <Moon v-else class="w-4 h-4" />
            </button>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
