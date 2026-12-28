import { createApp, createSSRApp } from 'vue'
import './style.css'
import App from './App.vue'
import { reveal } from './reveal.js'

const racine = document.querySelector('#app')
const creer = racine.hasChildNodes() ? createSSRApp : createApp

creer(App).directive('reveal', reveal).mount(racine)
