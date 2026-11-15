<script setup lang="ts">
defineProps<{ section: { intro?: string; items?: string[]; outro?: string } }>();
</script>

<template>
  <p v-if="section.intro" class="mb-4">{{ section.intro }}</p>
  <ul v-if="section.items" class="mb-4">
    <li v-for="item in section.items" :key="item">{{ item }}</li>
  </ul>
  <p v-if="section.outro" class="mb-4">{{ section.outro }}</p>
</template>
