<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import APropos from './components/APropos.vue'
import Competences from './components/Competences.vue'
import Projets from './components/Projets.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="overflow-x-clip">
    <Navbar />
    <main>
      <Hero id="home" />
      <APropos id="apropos" />
      <Competences id="competences" />
      <Projets id="projets" />
      <Contact id="contact" />
    </main>
    <Footer />
  </div>
</template>
