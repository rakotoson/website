<script setup>
defineProps({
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
  }
});
</script>

<template>
  <div class="max-w-3xl">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h2 class="h-section mt-5">{{ title }}</h2>
    <p v-if="intro" class="mt-6 max-w-2xl text-base sm:text-lg text-fg-muted leading-relaxed">{{ intro }}</p>
  </div>
</template>
