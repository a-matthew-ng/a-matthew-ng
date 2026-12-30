<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Expertise from './components/Expertise.vue'
import Services from './components/Services.vue'
import Impact from './components/Impact.vue'
import Lab from './components/Lab.vue'
import Philosophy from './components/Philosophy.vue'
import Contact from './components/Contact.vue'

const lang = ref('es')
const toggleLang = () => { lang.value = lang.value === 'es' ? 'en' : 'es' }
provide('lang', lang)
provide('toggleLang', toggleLang)

let observer
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="ambient ambient-one"></div>
  <div class="ambient ambient-two"></div>
  <Navbar />
  <main>
    <Hero />
    <Expertise />
    <Services />
    <Impact />
    <Lab />
    <Philosophy />
    <Contact />
  </main>
  <a class="whatsapp-float" href="https://wa.me/573054705668" target="_blank" rel="noopener noreferrer" :aria-label="lang === 'es' ? 'Contactar por WhatsApp' : 'Contact on WhatsApp'">
    <i class="fab fa-whatsapp"></i>
  </a>
  <footer class="site-footer">
    <a href="#home" class="footer-mark">MW<span>.</span></a>
    <p>© {{ new Date().getFullYear() }} Matthew Nuñez · {{ lang === 'es' ? 'Tecnología, soluciones y automatización.' : 'Technology, solutions & automation.' }}</p>
    <a href="https://github.com/a-matthew-ng" target="_blank" rel="noopener noreferrer">GitHub <i class="fas fa-arrow-up-right-from-square"></i></a>
  </footer>
</template>