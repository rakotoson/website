<script setup>
import { reactive, computed, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import { Send, X } from 'lucide-vue-next';
import { contactInfo as contactInfoData } from '@/data/portfolio';

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

const { t, locale } = useI18n();
const contactInfo = computed(() => contactInfoData[locale.value]);
const firstField = ref(null);

const contactForm = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const closeModal = () => {
  emit('close');
};

const handleSubmit = () => {
  const mailtoLink = `mailto:${contactInfo.value.email}?subject=${encodeURIComponent(contactForm.subject)}&body=${encodeURIComponent(`From: ${contactForm.name} (${contactForm.email})\n\n${contactForm.message}`)}`;
  window.open(mailtoLink);
  closeModal();
  contactForm.name = '';
  contactForm.email = '';
  contactForm.subject = '';
  contactForm.message = '';
};

const panel = ref(null);
let returnFocusTo = null;

// Escape closes; Tab and Shift+Tab cycle inside the dialog instead of reaching the page behind it.
const onKeydown = (event) => {
  if (!props.show) return;
  if (event.key === 'Escape') {
    closeModal();
    return;
  }
  if (event.key !== 'Tab' || !panel.value) return;
  const focusables = [...panel.value.querySelectorAll('button:not([disabled]), input, textarea, a[href]')];
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (!panel.value.contains(active)) {
    event.preventDefault();
    first.focus();
  } else if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
};

// On open, move focus into the form; on close, give it back to the button that opened the modal.
watch(
  () => props.show,
  async (open) => {
    if (open) {
      returnFocusTo = document.activeElement;
      await nextTick();
      firstField.value?.focus();
    } else {
      returnFocusTo?.focus?.({ preventScroll: true });
      returnFocusTo = null;
    }
  }
);

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));

const fieldClass =
  'w-full rounded-md border border-line bg-card px-4 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors';
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="show"
        class="fixed inset-0 z-[60] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-[var(--backdrop)] backdrop-blur-sm" @click="closeModal"></div>

        <!-- Panel -->
        <div ref="panel" class="modal-panel tone-paper glass relative w-full max-w-lg max-h-[calc(100svh-2rem)] overflow-y-auto rounded-lg" data-lenis-prevent>
          <div class="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8">
            <div>
              <p class="eyebrow">{{ t('contactModal.subtitle') }}</p>
              <h2 id="contact-title" class="mt-3 text-3xl font-medium tracking-[-0.04em] leading-[0.93]">
                {{ t('contactModal.title') }}
              </h2>
            </div>
            <button
              @click="closeModal"
              class="btn btn-ghost btn-sm btn-icon w-9 shrink-0"
              :aria-label="t('contactModal.close')"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form @submit.prevent="handleSubmit" class="p-6 sm:p-8 space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-medium text-fg-muted mb-1.5">{{ t('contactModal.name') }}</label>
                <input
                  id="contact-name"
                  ref="firstField"
                  v-model="contactForm.name"
                  type="text"
                  required
                  autocomplete="name"
                  :placeholder="t('contactModal.namePlaceholder')"
                  :class="fieldClass"
                />
              </div>
              <div>
                <label for="contact-email" class="block text-xs font-medium text-fg-muted mb-1.5">{{ t('contactModal.email') }}</label>
                <input
                  id="contact-email"
                  v-model="contactForm.email"
                  type="email"
                  required
                  autocomplete="email"
                  :placeholder="t('contactModal.emailPlaceholder')"
                  :class="fieldClass"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-xs font-medium text-fg-muted mb-1.5">{{ t('contactModal.subject') }}</label>
              <input
                id="contact-subject"
                v-model="contactForm.subject"
                type="text"
                required
                :placeholder="t('contactModal.subjectPlaceholder')"
                :class="fieldClass"
              />
            </div>

            <div>
              <label for="contact-message" class="block text-xs font-medium text-fg-muted mb-1.5">{{ t('contactModal.message') }}</label>
              <textarea
                id="contact-message"
                v-model="contactForm.message"
                required
                rows="4"
                :placeholder="t('contactModal.messagePlaceholder')"
                :class="[fieldClass, 'resize-none']"
              ></textarea>
            </div>

            <button type="submit" class="btn btn-cta w-full mt-2">
              <Send class="w-4 h-4" />
              {{ t('contactModal.send') }}
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
