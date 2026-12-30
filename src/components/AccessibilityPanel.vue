<script setup>
import { inject, ref } from 'vue'
const lang = inject('lang')
const accessibility = inject('accessibility')
const open = ref(false)
const cycleText = (direction) => {
  const sizes = ['normal', 'large', 'larger']
  const current = sizes.indexOf(accessibility.textSize.value)
  accessibility.textSize.value = sizes[Math.max(0, Math.min(sizes.length - 1, current + direction))]
}
const reset = () => {
  accessibility.textSize.value = 'normal'
  accessibility.highContrast.value = false
  accessibility.reducedMotion.value = false
}
</script>

<template>
  <div class="accessibility-widget">
    <section v-if="open" class="accessibility-panel" :aria-label="lang === 'es' ? 'Panel de accesibilidad' : 'Accessibility panel'">
      <h2>{{ lang === 'es' ? 'Accesibilidad' : 'Accessibility' }}</h2>
      <p>{{ lang === 'es' ? 'Ajusta la lectura y la experiencia visual.' : 'Adjust readability and the visual experience.' }}</p>
      <div class="accessibility-row">
        <strong>{{ lang === 'es' ? 'Tamaño del texto' : 'Text size' }}</strong>
        <div class="accessibility-controls">
          <button type="button" aria-label="Reducir texto" @click="cycleText(-1)">A−</button>
          <button type="button" aria-label="Aumentar texto" @click="cycleText(1)">A+</button>
        </div>
      </div>
      <div class="accessibility-row">
        <strong>{{ lang === 'es' ? 'Alto contraste' : 'High contrast' }}</strong>
        <button class="accessibility-toggle" type="button" :aria-pressed="accessibility.highContrast.value" @click="accessibility.highContrast.value = !accessibility.highContrast.value">{{ accessibility.highContrast.value ? (lang === 'es' ? 'Activado' : 'On') : (lang === 'es' ? 'Desactivado' : 'Off') }}</button>
      </div>
      <div class="accessibility-row">
        <strong>{{ lang === 'es' ? 'Reducir movimiento' : 'Reduce motion' }}</strong>
        <button class="accessibility-toggle" type="button" :aria-pressed="accessibility.reducedMotion.value" @click="accessibility.reducedMotion.value = !accessibility.reducedMotion.value">{{ accessibility.reducedMotion.value ? (lang === 'es' ? 'Activado' : 'On') : (lang === 'es' ? 'Desactivado' : 'Off') }}</button>
      </div>
      <button class="accessibility-reset" type="button" @click="reset">{{ lang === 'es' ? 'Restablecer ajustes' : 'Reset settings' }}</button>
    </section>
    <button class="accessibility-trigger" type="button" :aria-expanded="open" :aria-label="lang === 'es' ? 'Abrir panel de accesibilidad' : 'Open accessibility panel'" @click="open = !open">
      <i class="fas fa-universal-access" aria-hidden="true"></i>
    </button>
  </div>
</template>