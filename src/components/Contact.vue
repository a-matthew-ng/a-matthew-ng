<script setup>
import { inject } from 'vue'
const lang = inject('lang')
</script>
<template>
  <section id="contact" class="contact-section"><div class="contact-shell reveal">
    <p class="section-eyebrow">{{ lang === 'es' ? 'EL SIGUIENTE PASO EMPIEZA AQUÍ' : 'THE NEXT STEP STARTS HERE' }}</p>
    <h2>{{ lang === 'es' ? '¿Tienes una idea, un reto o una oportunidad?' : 'Have an idea, a challenge or an opportunity?' }}</h2>
    <p class="contact-description">{{ lang === 'es' ? 'Si buscas sumar talento a tu equipo o necesitas apoyo para construir y mejorar una solución tecnológica, conversemos.' : 'Whether you are looking for someone to join your team or need help building and improving a technology solution, let’s talk.' }}</p>
    <div class="contact-actions"><a class="button button-primary" href="https://wa.me/573054705668?text=Hola%20Matthew%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar." target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i> WhatsApp</a><a class="button button-secondary" href="mailto:matthewalexanderng@gmail.com"><i class="far fa-envelope"></i> matthewalexanderng@gmail.com</a></div>
    <div class="contact-social"><a href="https://www.linkedin.com/in/matthew-ang-engineer/" target="_blank" rel="noopener noreferrer">LinkedIn <i class="fas fa-arrow-up-right-from-square"></i></a><a href="https://github.com/a-matthew-ng" target="_blank" rel="noopener noreferrer">GitHub <i class="fas fa-arrow-up-right-from-square"></i></a></div>
  </div></section>
</template>