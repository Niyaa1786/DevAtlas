import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import 'vue-sonner/style.css'
import '@/styles/tokens.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
