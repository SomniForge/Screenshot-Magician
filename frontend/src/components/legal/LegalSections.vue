<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LegalDefaultSection from './LegalDefaultSection.vue';

// Renders legal page sections from the message files: each section has a title and optional
// intro paragraph, bullet list and closing paragraph. Use the "section" slot to replace one
// section's body (for text with inline links).
const props = defineProps<{ keyPrefix: string }>();

const { t, tm, rt, locale } = useI18n();

type Section = { id: string; title: string; intro?: string; items?: string[]; outro?: string };

const sections = () => {
  const raw = tm(`${props.keyPrefix}.sections`) as Record<string, Record<string, unknown>>;
  return Object.entries(raw).map(([id, section]): Section => ({
    id,
    title: rt(section.title as never),
    intro: section.intro ? rt(section.intro as never) : undefined,
    items: Array.isArray(section.items) ? section.items.map((item) => rt(item as never)) : undefined,
    outro: section.outro ? rt(section.outro as never) : undefined
  }));
};
</script>

<template>
  <v-alert v-if="locale !== 'en'" type="info" variant="tonal" density="compact" class="mb-6">
    {{ t('legal.translationNotice') }}
  </v-alert>
  <template v-for="(section, index) in sections()" :key="section.id">
    <h2 class="text-h5 mb-4">{{ index + 1 }}. {{ section.title }}</h2>
    <slot name="section" :section="section">
      <LegalDefaultSection :section="section" />
    </slot>
  </template>
</template>
