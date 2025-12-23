import { createApp, ref, watchEffect } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')

const counterBtn = document.querySelector('button#counter')
const resetBtn = document.querySelector('button#reset')

const counterState = ref(0)

watchEffect(renderCounter)

function renderCounter() {
  if (counterBtn) {
    counterBtn.textContent = `count is ${counterState.value}`
    counterBtn.classList.toggle('bg-red-700', isCounterTooBig())
    counterBtn.classList.toggle('bg-gray-200', !isCounterTooBig())
  }
}

function isCounterTooBig() {
  return counterState.value >= 7
}


counterBtn?.addEventListener('click', () => {
  counterState.value++
})

resetBtn?.addEventListener('click', () => {
  counterState.value = 0
})

setInterval(() => {
  counterState.value++
}, 1000)
