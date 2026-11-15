<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LegalSections from '@/components/legal/LegalSections.vue';
import LegalContact from '@/components/legal/LegalContact.vue';
import LegalDefaultSection from '@/components/legal/LegalDefaultSection.vue';

const { t, d } = useI18n();
const LAST_UPDATED = new Date(2026, 3, 22);
</script>

<template>
  <div class="terms-container">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="8">
          <h1 class="text-h3 mb-6 text-center">{{ t('legal.terms.title') }}</h1>
          <p class="text-subtitle-1 mb-6 text-center text-medium-emphasis">
            {{ t('legal.lastUpdated', { date: d(LAST_UPDATED, 'short') }) }}
          </p>

          <v-card class="mb-6 pa-4" variant="outlined">
            <div class="text-body-1">
              <LegalSections key-prefix="legal.terms">
                <template #section="{ section }">
            <template v-if="section.id === 'license'">
              <p class="mb-4">{{ t('legal.terms.licenseIntro') }}</p>
              <p class="mb-4 license-text" lang="en">
                Copyright (c) 2025 SomniForge<br><br>
                Permission is hereby granted, free of charge, to any person obtaining a copy
                of this software and associated documentation files (the "Software"), to deal
                in the Software without restriction, including without limitation the rights
                to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
                copies of the Software, and to permit persons to whom the Software is
                furnished to do so, subject to the following conditions:<br><br>
                The above copyright notice and this permission notice shall be included in all
                copies or substantial portions of the Software.<br><br>
                THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
                FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
                AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
                OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
                SOFTWARE.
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
.terms-container {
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

.license-text {
  font-family: monospace;
  background-color: rgba(0, 0, 0, 0.2);
  padding: 16px;
  border-radius: 4px;
  white-space: pre-line;
}
</style>
