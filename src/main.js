import 'vuetify/styles'
import '@/assets/styles/nullstyle.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { createVuetify } from 'vuetify'
import {
  VApp,
  VBtn,
  VCarousel,
  VCarouselItem,
  VDialog,
  VExpansionPanel,
  VExpansionPanels,
  VForm,
  VIcon,
  VSnackbar,
  VTextarea,
  VTextField
} from 'vuetify/components'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'

const vuetify = createVuetify({
  components: {
    VApp,
    VBtn,
    VCarousel,
    VCarouselItem,
    VDialog,
    VExpansionPanel,
    VExpansionPanels,
    VForm,
    VIcon,
    VSnackbar,
    VTextarea,
    VTextField
  },
  icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
  theme: {
    defaultTheme: 'nomad',
    themes: {
      nomad: {
        dark: false,
        colors: { background: '#ffffff', surface: '#ffffff', primary: '#0b0b0c', secondary: '#a5391f', error: '#a81b1b' }
      }
    }
  },
  defaults: {
    VBtn: { rounded: 0, variant: 'flat', class: 'btn' },
    VTextField: { variant: 'outlined', rounded: 0, color: 'primary' },
    VTextarea: { variant: 'outlined', rounded: 0, color: 'primary' }
  }
})

createApp(App).use(createPinia()).use(router).use(vuetify).mount('#app')
