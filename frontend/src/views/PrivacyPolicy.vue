<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LegalSections from '@/components/legal/LegalSections.vue';
import LegalContact from '@/components/legal/LegalContact.vue';
import LegalDefaultSection from '@/components/legal/LegalDefaultSection.vue';

const { t, d } = useI18n();
const LAST_UPDATED = new Date(2026, 3, 22);
</script>

<template>
  <div class="policy-container">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="8">
          <h1 class="text-h3 mb-6 text-center">{{ t('legal.privacy.title') }}</h1>
          <p class="text-subtitle-1 mb-6 text-center text-medium-emphasis">
            {{ t('legal.lastUpdated', { date: d(LAST_UPDATED, 'short') }) }}
          </p>

          <v-card class="mb-6 pa-4" variant="outlined">
            <div class="text-body-1">
              <LegalSections key-prefix="legal.privacy">
                <template #section="{ section }">
            <template v-if="section.id === 'analytics'">
              <p class="mb-4">{{ section.intro }}</p>
              <ul class="mb-4">
                <li v-for="item in section.items" :key="item">{{ item }}</li>
              </ul>
              <p class="mb-4">{{ section.outro }}</p>
              <p class="mb-4">
                <i18n-t keypath="legal.privacy.analyticsLinks" tag="span" scope="global">
                  <template #terms>
                    <a href="https://marketingplatform.google.com/about/analytics/terms/us/" target="_blank" rel="noopener">{{ t('legal.privacy.analyticsTerms') }}</a>
                  </template>
                  <template #policy>
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">{{ t('legal.privacy.googlePrivacy') }}</a>
                  </template>
                  <template #optout>
                    <a href="https://tools.google.com/dlpage/gaoptout/" target="_blank" rel="noopener">{{ t('legal.privacy.optOut') }}</a>
                  </template>
                </i18n-t>
              </p>
            </template>
            <LegalContact v-else-if="section.id === 'contact'" :intro="section.intro" />
            <LegalDefaultSection v-else :section="section" />
          </template>
              </LegalSections>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.policy-container {
  padding: 32px 16px;
  min-height: 100%;
  background-color: #121313;
  overflow-y: auto;
  height: 100%;
  position: relative;
}

.v-container {
  max-width: 1200px;
  margin: 0 auto;
}

h1, :deep(h2) {
  color: #ffffff;
}

:deep(a) {
  color: #42a5f5;
  text-decoration: none;
}

:deep(a:hover) {
  text-decoration: underline;
}

:deep(ul) {
  padding-inline-start: 24px;
  margin-bottom: 16px;
}

:deep(li) {
  margin-bottom: 8px;
}

.v-card {
  background-color: #1E1E1E !important;
  color: #E0E0E0 !important;
}
</style>
