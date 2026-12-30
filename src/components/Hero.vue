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
      <div class="hero-visual hero-showcase reveal" :aria-label="lang === 'es' ? 'Áreas de soluciones tecnológicas' : 'Technology solution areas'">
        <div class="showcase-glow"></div>
        <div class="showcase-grid"></div>
        <div class="showcase-orbit showcase-orbit-one"></div>
        <div class="showcase-orbit showcase-orbit-two"></div>
        <div class="brand-card">
          <div class="brand-card-top"><span class="brand-card-kicker">PERSONAL BRAND</span><span class="brand-card-status"><i></i> AVAILABLE</span></div>
          <div class="brand-card-logo"><img :src="baseUrl + 'marcaMW1.png'" alt="Isologo MW en lavanda" /></div>
          <div class="brand-card-name">MATTHEW NUÑEZ</div>
          <div class="brand-card-role">{{ lang === 'es' ? 'TECHNOLOGY SOLUTIONS' : 'TECHNOLOGY SOLUTIONS' }}</div>
          <div class="brand-card-line"></div>
          <div class="brand-card-bottom"><span>ENGINEERING</span><span>·</span><span>INTEGRATION</span><span>·</span><span>AUTOMATION</span></div>
        </div>
        <div class="showcase-chip chip-software"><span class="chip-icon"><i class="fas fa-code"></i></span><span><b>Software</b><small>{{ lang === 'es' ? 'Desarrollo' : 'Development' }}</small></span></div>
        <div class="showcase-chip chip-infra"><span class="chip-icon"><i class="fas fa-cloud"></i></span><span><b>{{ lang === 'es' ? 'Infraestructura' : 'Infrastructure' }}</b><small>Cloud & deployment</small></span></div>
        <div class="showcase-chip chip-automation"><span class="chip-icon"><i class="fas fa-wand-magic-sparkles"></i></span><span><b>{{ lang === 'es' ? 'Automatización' : 'Automation' }}</b><small>AI & workflows</small></span></div>
        <div class="showcase-chip chip-integration"><span class="chip-icon"><i class="fas fa-diagram-project"></i></span><span><b>{{ lang === 'es' ? 'Integración' : 'Integration' }}</b><small>Connected systems</small></span></div>
        <div class="showcase-caption"><span></span>{{ lang === 'es' ? 'De la idea a la operación' : 'From idea to operation' }}</div>
      </div>
    </div>
    <a class="scroll-cue" href="#expertise"><span>{{ lang === 'es' ? 'DESCUBRE MÁS' : 'SCROLL TO EXPLORE' }}</span><i class="fas fa-arrow-down"></i></a>
  </section>
</template>