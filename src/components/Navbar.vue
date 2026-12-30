<script setup>
import { inject, ref, onMounted, onUnmounted } from 'vue'
const baseUrl = import.meta.env.BASE_URL
const lang = inject('lang')
const toggleLang = inject('toggleLang')
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const handleScroll = () => { isScrolled.value = window.scrollY > 24 }
const closeMenu = () => { mobileMenuOpen.value = false }
onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled }">
    <nav class="nav-shell" aria-label="Main navigation">
      <a href="#home" class="brand" @click="closeMenu" aria-label="Matthew Nuñez - inicio">
        <img class="brand-wordmark brand-isotype" :src="baseUrl + 'marcaMW-white.svg'" alt="Isologo MW" />
      </a>
      <div class="desktop-nav">
        <a href="#expertise">{{ lang === 'es' ? 'Capacidades' : 'Expertise' }}</a>
        <a href="#services">{{ lang === 'es' ? 'Servicios' : 'Services' }}</a>
        <a href="#impact">{{ lang === 'es' ? 'Experiencia' : 'Experience' }}</a>
        <a href="#flujolab">FlujoLab</a>
        <button class="language-button" @click="toggleLang" :aria-label="lang === 'es' ? 'Switch to English' : 'Cambiar a español'"><i class="fas fa-globe"></i>{{ lang.toUpperCase() }}</button>
        <a class="nav-cta" href="#contact">{{ lang === 'es' ? 'Hablemos' : "Let's talk" }} <i class="fas fa-arrow-up-right-from-square"></i></a>
      </div>
      <div class="mobile-actions">
        <button class="language-button" @click="toggleLang">{{ lang.toUpperCase() }}</button>
        <button class="menu-button" @click="mobileMenuOpen = !mobileMenuOpen" :aria-expanded="mobileMenuOpen" aria-label="Toggle navigation"><i :class="mobileMenuOpen ? 'fas fa-xmark' : 'fas fa-bars'"></i></button>
      </div>
    </nav>
    <div v-if="mobileMenuOpen" class="mobile-nav">
      <a href="#expertise" @click="closeMenu">{{ lang === 'es' ? 'Capacidades' : 'Expertise' }}</a>
      <a href="#services" @click="closeMenu">{{ lang === 'es' ? 'Servicios' : 'Services' }}</a>
      <a href="#impact" @click="closeMenu">{{ lang === 'es' ? 'Experiencia' : 'Experience' }}</a>
      <a href="#flujolab" @click="closeMenu">FlujoLab</a>
      <a href="#contact" @click="closeMenu">{{ lang === 'es' ? 'Contacto' : 'Contact' }}</a>
    </div>
  </header>
</template>