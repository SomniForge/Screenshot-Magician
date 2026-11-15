<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { SUPPORTED_LOCALES, setLocale, type AppLocale } from '@/i18n';
import { useAnalytics } from '@/composables/useAnalytics';

// variant "nav": a list item for the side navigation (collapses to its icon in rail mode).
// variant "select": a plain dropdown field, used in the editor's Settings dialog.
const props = withDefaults(defineProps<{ variant?: 'nav' | 'select' }>(), { variant: 'nav' });

const { t, locale } = useI18n();
const { trackEvent } = useAnalytics();
const isSwitching = ref(false);

const currentName = computed(
  () => SUPPORTED_LOCALES.find((option) => option.code === locale.value)?.name ?? SUPPORTED_LOCALES[0].name
);

const items = SUPPORTED_LOCALES.map((option) => ({ title: option.name, value: option.code }));

const choose = async (code: AppLocale) => {
  if (code === locale.value || isSwitching.value) return;
  const previous = locale.value;
  isSwitching.value = true;
  try {
    await setLocale(code);
    trackEvent('language_changed', { from: previous, to: code });
  } finally {
    isSwitching.value = false;
  }
};
</script>

<template>
  <v-select
    v-if="props.variant === 'select'"
    :model-value="locale"
    :items="items"
    :label="t('language.label')"
    :loading="isSwitching"
    prepend-inner-icon="mdi-translate"
    variant="outlined"
    density="comfortable"
    hide-details
    @update:model-value="choose($event as AppLocale)"
  ></v-select>

  <v-menu v-else location="end bottom">
    <template #activator="{ props: activatorProps }">
      <v-list-item
        v-bind="activatorProps"
        prepend-icon="mdi-translate"
        :title="currentName"
        :subtitle="t('language.label')"
        :aria-label="t('language.choose')"
        value="language"
      ></v-list-item>
    </template>
    <v-list density="compact" :aria-label="t('language.choose')">
      <v-list-item
        v-for="option in SUPPORTED_LOCALES"
        :key="option.code"
        :active="option.code === locale"
        :title="option.name"
        :lang="option.code"
        @click="choose(option.code)"
      ></v-list-item>
    </v-list>
  </v-menu>
</template>
