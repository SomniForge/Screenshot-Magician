<script setup lang="ts">
import { useI18n } from 'vue-i18n';

defineProps<{ intro?: string }>();
const { t } = useI18n();
</script>

<template>
  <p v-if="intro" class="mb-4">{{ intro }}</p>
  <ul>
    <li>{{ t('legal.viaGithub') }} <a href="https://github.com/SomniForge" target="_blank" rel="noopener">@SomniForge</a></li>
    <li>{{ t('legal.viaTwitter') }} <a href="https://twitter.com/SomniForge" target="_blank" rel="noopener">@SomniForge</a></li>
  </ul>
</template>
