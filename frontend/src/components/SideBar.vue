// src/components/SideBar.vue

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher.vue';

defineOptions({
  name: 'AppSideBar'
});

const { t } = useI18n();
</script>

<template>
  <!--
    Rail that expands on hover. With expand-on-hover Vuetify overlays the expanded drawer instead of
    resizing v-main, so hovering the nav no longer shoves the whole editor sideways.
  -->
  <v-navigation-drawer
    rail
    expand-on-hover
    permanent
    color="#131213"
  >
    <v-list density="compact" nav>
      <v-list-item prepend-icon="mdi-home" :title="t('nav.home')" value="home" to="/"></v-list-item>
      <v-divider></v-divider>
      <v-list-item prepend-icon="mdi-camera-iris" :title="t('nav.editor')" value="ssmag" to="/ssmag"></v-list-item>
      <v-list-item prepend-icon="mdi-github" :title="t('nav.sourceCode')" value="github" href="https://github.com/SomniForge/sebz.xyz"></v-list-item>
    </v-list>

    <template #append>
      <v-list density="compact" nav>
        <LanguageSwitcher />
      </v-list>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
.v-list-item {
  color: aliceblue;
}
</style>
