import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createGtag } from "vue-gtag";

// Import Vuetify plugin instance
import vuetify from './plugins/vuetify'

import App from './App.vue'
import router from './router'
import { i18n, initLocale } from './i18n'

// Override with VITE_GA_ID at build time; an empty value (used by staging) disables Google Analytics.
const gaTagId = (import.meta.env.VITE_GA_ID ?? 'G-5692SEBW21').trim()

const app = createApp(App)

app.use(i18n)
if (gaTagId) app.use(createGtag({ tagId: gaTagId }))
app.use(vuetify)
app.use(createPinia())
app.use(router)

// Load the visitor's language before the first render so the page doesn't flash English.
void initLocale().finally(() => app.mount('#app'))
