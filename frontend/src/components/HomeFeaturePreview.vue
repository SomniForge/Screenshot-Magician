<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import sceneUrl from '@/assets/home-scene.svg';
import { getChatLineColor } from '@/features/magician/chatColors';
import { JPEG_EXPORT_QUALITY } from '@/features/magician/constants';

const props = defineProps<{ feature: string }>();

const { locale } = useI18n();
const sceneStyle = { backgroundImage: `url("${sceneUrl}")` };

// Like the example above the features, chat text stays in English.
const colorLines = [
  'Dana Reyes says: Get in.',
  '* Dana Reyes starts the car.',
  'Marcus Hale (cellphone): Hurry up.',
  'You paid Dana Reyes $50.'
].map((text) => ({ text, color: getChatLineColor(text) }));

const censorTypes = ['bar', 'blur', 'invisible'];

// The export preview makes real files in the browser and shows their sizes.
const exportFiles = ref<{ name: string; bytes: number }[]>([]);

const formatSize = (bytes: number) =>
  new Intl.NumberFormat(locale.value, { style: 'unit', unit: 'kilobyte', maximumFractionDigits: 0 }).format(bytes / 1024);

const createExportFiles = async () => {
  const image = new Image();
  image.src = sceneUrl;
  await image.decode();

  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);

  const toFile = (name: string, type: string, quality?: number) =>
    new Promise<{ name: string; bytes: number }>((resolve) => {
      canvas.toBlob((blob) => resolve({ name, bytes: blob?.size ?? 0 }), type, quality);
    });

  exportFiles.value = (await Promise.all([
    toFile('screenshot.png', 'image/png'),
    toFile('screenshot.jpg', 'image/jpeg', JPEG_EXPORT_QUALITY)
  ])).filter((file) => file.bytes > 0);
};

onMounted(() => {
  if (props.feature === 'export') {
    createExportFiles().catch((error) => console.error('Failed to create the export preview:', error));
  }
});
</script>

<template>
  <div class="preview" lang="en" aria-hidden="true">
    <div v-if="feature === 'chatColors'" class="chat">
      <p
        v-for="(line, index) in colorLines"
        :key="line.text"
        class="color-line"
        :style="{ '--line-color': line.color, animationDelay: `${index * 0.5}s` }"
      >{{ line.text }}</p>
    </div>

    <div v-else-if="feature === 'censor'" class="chat">
      <p v-for="(type, index) in censorTypes" :key="type">
        Dana Reyes says:
        <span :class="['secret', `secret--${type}`]" :style="{ animationDelay: `${index * 0.5}s` }">4812</span>
      </p>
    </div>

    <div v-else-if="feature === 'layers'" class="scene" :style="sceneStyle">
      <div class="layer layer--image" :style="sceneStyle"></div>
      <div class="layer layer--chat chat">
        <p :style="{ color: colorLines[0].color }">{{ colorLines[0].text }}</p>
        <p :style="{ color: colorLines[1].color }">{{ colorLines[1].text }}</p>
      </div>
    </div>

    <div v-else class="export">
      <div class="scene" :style="sceneStyle"></div>
      <p v-for="file in exportFiles" :key="file.name">
        <span>{{ file.name }}</span>
        <span>{{ formatSize(file.bytes) }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.preview {
  height: 168px;
  overflow: hidden;
  border: 1px solid var(--home-border);
  border-radius: 8px;
  background: var(--home-surface);
}

.preview p {
  margin: 0;
}

.chat {
  color: rgb(241, 241, 241);
  font: 700 0.75rem/1.4 Arial, sans-serif;
  text-shadow:
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}

.preview > .chat {
  display: grid;
  align-content: center;
  gap: 10px;
  height: 100%;
  padding: 0 14px;
}

.scene {
  position: relative;
  height: 100%;
  background-position: center bottom;
  background-size: cover;
}

/* Lines start as plain text, then take their in-game color. */
.color-line {
  color: var(--line-color);
  animation: colorize 7s ease-in-out infinite backwards;
}

@keyframes colorize {
  0%, 12% { color: #8b9198; }
  20%, 92% { color: var(--line-color); }
  100% { color: #8b9198; }
}

.secret {
  padding: 0 3px;
  animation: 7s ease-in-out infinite backwards;
}

.secret--bar {
  background: #000;
  color: #000;
  animation-name: censor-bar;
}

.secret--blur {
  filter: blur(4px);
  animation-name: censor-blur;
}

.secret--invisible {
  opacity: 0;
  animation-name: censor-invisible;
}

@keyframes censor-bar {
  0%, 12%, 100% { background: transparent; color: inherit; }
  20%, 92% { background: #000; color: #000; }
}

@keyframes censor-blur {
  0%, 12%, 100% { filter: blur(0); }
  20%, 92% { filter: blur(4px); }
}

@keyframes censor-invisible {
  0%, 12%, 100% { opacity: 1; }
  20%, 92% { opacity: 0; }
}

.layer {
  position: absolute;
  outline: 1px dashed #64b5f6;
  outline-offset: 3px;
}

.layer--chat {
  top: 14px;
  left: 14px;
  animation: move-chat 8s ease-in-out infinite;
}

.layer--image {
  right: 16px;
  bottom: 16px;
  width: 84px;
  height: 56px;
  background-position: 78% 70%;
  background-size: 260px;
  border: 2px solid #fff;
  animation: move-image 8s ease-in-out infinite;
}

@keyframes move-chat {
  0%, 10%, 90%, 100% { transform: none; }
  30%, 70% { transform: translate(12px, 14px); }
}

@keyframes move-image {
  0%, 30%, 95%, 100% { transform: none; }
  50%, 75% { transform: translateX(-70px) scale(1.12); }
}

.export {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.export .scene {
  flex: 1;
  height: auto;
}

.export p {
  display: flex;
  justify-content: space-between;
  padding: 7px 14px;
  border-top: 1px solid var(--home-border);
  color: var(--home-text);
  font-size: 0.8125rem;
  line-height: 1.4;
}

.export p span:last-child {
  color: var(--home-muted);
}

@media (prefers-reduced-motion: reduce) {
  .preview * {
    animation: none !important;
  }
}
</style>
