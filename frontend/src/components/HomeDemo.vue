<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import sceneUrl from '@/assets/home-scene.svg';
import { getChatLineColor } from '@/features/magician/chatColors';

const { t } = useI18n();

// Example lines stay in English: chat text comes from the game server, not from the site's language.
const lines = [
  { time: '21:14:11', text: 'Marcus Hale says: You made it. Any trouble?' },
  { time: '21:14:16', text: 'Avery Stone says: None. Let\'s keep this short.' },
  { time: '21:14:22', text: '* Marcus Hale slides an envelope across the hood.' },
  { time: '21:14:27', text: 'You received $250 from Marcus Hale.' },
  { time: '21:14:31', text: 'Avery Stone says [low]: Not out here.' },
  { time: '21:14:35', text: 'Dana Reyes (cellphone): Are you on your way?' }
].map((line) => ({ ...line, color: getChatLineColor(line.text) }));
</script>

<template>
  <div class="demo">
    <figure class="demo-log">
      <figcaption>{{ t('home.hero.chatLog') }}</figcaption>
      <div class="demo-log-lines" lang="en">
        <p v-for="line in lines" :key="line.time">[{{ line.time }}] {{ line.text }}</p>
      </div>
    </figure>
    <figure class="demo-result">
      <figcaption>{{ t('home.hero.result') }}</figcaption>
      <div class="demo-scene" lang="en" :style="{ backgroundImage: `url(&quot;${sceneUrl}&quot;)` }">
        <p v-for="line in lines" :key="line.time" :style="{ color: line.color }">{{ line.text }}</p>
      </div>
    </figure>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 24px;
}

.demo figure {
  display: flex;
  flex-direction: column;
  margin: 0;
  min-width: 0;
}

.demo figcaption {
  margin-bottom: 10px;
  color: var(--home-muted);
  font-size: 0.875rem;
}

.demo p {
  margin: 0;
  overflow-wrap: anywhere;
}

.demo-log-lines,
.demo-scene {
  flex: 1;
  border: 1px solid var(--home-border);
  border-radius: 8px;
}

.demo-log-lines {
  display: grid;
  align-content: start;
  gap: 16px;
  padding: 20px;
  background: var(--home-surface);
  color: var(--home-muted);
  font: 0.875rem/1.6 ui-monospace, Consolas, Menlo, monospace;
}

.demo-scene {
  aspect-ratio: 16 / 9;
  padding: 20px 22px;
  background-position: center bottom;
  background-size: cover;
  font: 700 clamp(0.75rem, 1.2vw, 1rem)/1.45 Arial, sans-serif;
  text-shadow:
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}

@media (max-width: 800px) {
  .demo {
    grid-template-columns: minmax(0, 1fr);
  }

  .demo-log-lines {
    gap: 6px;
    padding: 14px;
    font-size: 0.75rem;
  }

  .demo-scene {
    aspect-ratio: 4 / 3;
    padding: 12px 14px;
  }
}
</style>
