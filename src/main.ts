import './assets/styles/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { router } from './router'
import AppButton from './components/AppButton.vue'

const pinia = createPinia()
pinia.use(({ store }) => {
    store.$subscribe((mutation, state) => {
        console.log('STORE UPDATED')
        localStorage.setItem('board', JSON.stringify(state));
    }, { deep: true })
})

const app = createApp(App)
app.use(router)
app.use(pinia)
app.component('AppButton', AppButton)
app.mount('#app')
