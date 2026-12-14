<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
});

const num = (index) => String(index + 1).padStart(2, '0');
</script>

<template>
  <ol class="grid md:grid-cols-3 gap-4">
    <li
      v-for="(edu, index) in items"
      :key="index"
      class="rounded-lg border border-line bg-card p-6 sm:p-7 flex flex-col"
    >
      <span class="font-mono text-xs text-fg-subtle">{{ num(index) }}</span>
      <h3 class="h-card mt-8">{{ edu.title }}</h3>
      <p class="mt-3">{{ edu.institution }}</p>
      <p v-if="edu.location" class="text-sm text-fg-subtle">{{ edu.location }}</p>
      <p v-if="edu.detail" class="mt-auto pt-6">
        <span class="chip">{{ edu.detail }}</span>
      </p>
    </li>
  </ol>
</template>
