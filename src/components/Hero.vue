<script setup>
import { inject } from 'vue'
const baseUrl = import.meta.env.BASE_URL
const lang = inject('lang')
</script>

<template>
  <section id="home" class="hero-section">
    <div class="hero-grid">
      <div class="hero-copy reveal active">
        <div class="eyebrow"><span class="status-dot"></span>{{ lang === 'es' ? 'INGENIERÍA · INTEGRACIÓN · AUTOMATIZACIÓN' : 'ENGINEERING · INTEGRATION · AUTOMATION' }}</div>
        <p class="hero-kicker">{{ lang === 'es' ? 'Hola, soy Matthew.' : "Hi, I'm Matthew." }}</p>
        <h1>{{ lang === 'es' ? 'Conecto tecnología con ' : 'I connect technology with ' }}<span>{{ lang === 'es' ? 'problemas reales.' : 'real-world problems.' }}</span></h1>
        <p class="hero-description">{{ lang === 'es' ? 'Diseño, desarrollo e integro soluciones tecnológicas para mejorar procesos, conectar sistemas y construir productos digitales confiables. Mi trabajo va del código y la arquitectura a la automatización y la operación.' : 'I design, build and integrate technology solutions that improve processes, connect systems and deliver reliable digital products. My work spans software, architecture, automation and technical operations.' }}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#contact">{{ lang === 'es' ? 'Hablemos de tu proyecto' : "Let's discuss your project" }} <i class="fas fa-arrow-right"></i></a>
          <a class="button button-secondary" href="#expertise">{{ lang === 'es' ? 'Explorar capacidades' : 'Explore my expertise' }}</a>
        </div>
        <div class="hero-proof"><span>4+ {{ lang === 'es' ? 'años en tecnología' : 'years in technology' }}</span><span class="proof-divider"></span><span>{{ lang === 'es' ? 'Software · Sistemas · Operaciones' : 'Software · Systems · Operations' }}</span></div>
      </div>
      <div class="hero-visual reveal" aria-label="Technology solution areas">
        <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
        <div class="visual-core"><img :src="baseUrl + 'marcaMW.svg'" alt="Isologo MW de Matthew Nuñez" /><small>TECH<br/>SOLUTIONS</small></div>
        <div class="orbit-label label-code"><i class="fas fa-code"></i><span>Software</span></div>
        <div class="orbit-label label-cloud"><i class="fas fa-cloud"></i><span>Infrastructure</span></div>
        <div class="orbit-label label-ai"><i class="fas fa-wand-magic-sparkles"></i><span>Automation</span></div>
        <div class="orbit-label label-link"><i class="fas fa-diagram-project"></i><span>Integration</span></div>
        <div class="visual-note"><span class="note-line"></span>{{ lang === 'es' ? 'De la idea a la operación' : 'From idea to operation' }}</div>
      </div>
    </div>
    <a class="scroll-cue" href="#expertise"><span>{{ lang === 'es' ? 'DESCUBRE MÁS' : 'SCROLL TO EXPLORE' }}</span><i class="fas fa-arrow-down"></i></a>
  </section>
</template>