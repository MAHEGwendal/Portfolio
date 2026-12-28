<template>
  <section class="relative isolate flex min-h-svh items-center overflow-clip pt-18">
    <div class="mx-auto grid w-full max-w-7xl items-center gap-x-12 gap-y-10 px-5 py-10 md:px-10 lg:grid-cols-[1.6fr_1fr]">
      <h1 class="apparait text-4xl leading-none font-bold md:text-5xl lg:self-end">
        <span class="mb-2 block font-sans text-xl font-normal tracking-normal text-discret">Bonjour, je suis</span>
        Gwendal Mahé
      </h1>

      <div class="flex flex-col items-center gap-7 text-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <img src="/images/photo.webp" alt="Portrait de Gwendal Mahé, bonnet noir et lunettes rondes" width="720" height="720" fetchpriority="high" style="--delai: 150ms" class="apparait aspect-square w-52 rounded-full border-2 border-primary p-1.5 md:w-64 lg:w-[min(100%,45svh,22rem)]" />
        <p style="--delai: 250ms" class="apparait max-w-lg text-lg leading-relaxed">
          Étudiant en Mastère Développeur Fullstack à Nantes, en alternance.
        </p>
        <a :href="cv" target="_blank" style="--delai: 350ms" class="apparait btn btn-primary btn-lg">Voir mon CV</a>
      </div>

      <nav class="menu-titre lg:self-start" aria-label="Sections">
        <a v-for="(lien, i) in liens" :key="lien.href" :href="lien.href" class="apparait" :style="{ '--rang': i, '--delai': `${200 + i * 90}ms` }" @pointerenter="actif = i" @focus="actif = i">
          <span :class="{ actif: actif === i }">{{ lien.nom }}</span>
        </a>
      </nav>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { cv, liens } from '../liens.js'

const actif = ref(2)
</script>

<style scoped>
.menu-titre {
  rotate: -5deg;
}

.menu-titre a {
  display: block;
  width: max-content;
  margin-left: calc(var(--rang) * 3vw);
}

.menu-titre a:first-child,
.menu-titre a:nth-child(2) {
  margin-left: 0;
}

.menu-titre span {
  position: relative;
  display: block;
  padding: 0.08em 0.35em;
  font: 800 clamp(2.5rem, 12.8vw, 6.5rem) / 1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--color-bordure);
  transition: color 0.25s;
}

.menu-titre span::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--color-primary);
  transform: skewX(-14deg) scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease-doux);
}

.menu-titre .actif {
  color: var(--color-primary-content);
}

.menu-titre .actif::before {
  transform: skewX(-14deg);
}

@media (min-width: 64rem) {
  .menu-titre a:nth-child(n) {
    margin-left: calc(var(--rang) * 2.5vw);
  }

  .menu-titre span {
    font-size: clamp(3rem, min(6.8vw, 13svh), 6.5rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu-titre span,
  .menu-titre span::before {
    transition: none;
  }
}

@media (min-width: 64rem) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .menu-titre {
      animation: glisse linear both;
      animation-timeline: scroll(root);
      animation-range: 0 100vh;
    }
  }
}

@keyframes glisse {
  to { translate: -14vw 0; }
}
</style>
