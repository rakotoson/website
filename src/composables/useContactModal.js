import { ref, watch } from 'vue';
import { getLenis } from '@/lib/smoothScroll';

// One contact modal for the whole site: the nav, hero, offers and final CTA all open it.
const isOpen = ref(false);

watch(isOpen, (open) => {
  const lenis = getLenis();
  if (!lenis) return;
  if (open) lenis.stop();
  else lenis.start();
});

export function useContactModal() {
  return {
    isOpen,
    openContact: () => {
      isOpen.value = true;
    },
    closeContact: () => {
      isOpen.value = false;
    }
  };
}
