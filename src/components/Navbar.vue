<template>
  <header class="fixed inset-x-0 top-0 z-50 bg-base-100/85 backdrop-blur-md">
    <div class="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-10">
      <a href="#home" class="shrink-0 py-1">
        <img src="/images/logo-complet.svg" alt="Gwendal Mahé, accueil" width="576" height="184" class="h-11 w-auto" />
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
        <a v-for="lien in liens" :key="lien.href" :href="lien.href" class="py-3 transition-colors hover:text-primary">{{ lien.nom }}</a>
        <a :href="cv" target="_blank" class="btn btn-outline border-bordure">Voir mon CV</a>
      </nav>

      <button type="button" class="btn btn-ghost btn-square -mr-2 md:hidden" aria-label="Ouvrir le menu" aria-haspopup="dialog" @click="menu.showModal()">
        <span class="burger" aria-hidden="true"></span>
      </button>
    </div>
    <div class="progression h-0.5 bg-primary" aria-hidden="true"></div>

    <dialog ref="menu" class="panneau inset-0 m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-base-200 px-5 pb-8 text-base-content" aria-label="Menu">
      <div class="flex min-h-full flex-col items-center">
        <div class="flex h-18 items-center self-end">
          <button type="button" class="btn btn-ghost btn-square -mr-2" aria-label="Fermer le menu" @click="menu.close()">
            <span class="burger" aria-hidden="true"></span>
          </button>
        </div>
        <nav class="flex flex-1 flex-col items-center justify-center gap-4 text-center font-display text-4xl font-bold" aria-label="Navigation mobile">
          <a v-for="(lien, i) in liens" :key="lien.href" :href="lien.href" class="entree px-4 py-2" :style="{ '--rang': i }" @click="menu.close()">{{ lien.nom }}</a>
        </nav>
        <a :href="cv" target="_blank" class="entree btn btn-primary btn-lg px-10" :style="{ '--rang': liens.length }">Voir mon CV</a>
      </div>
    </dialog>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { cv, liens } from '../liens.js'

const menu = ref(null)
</script>

<style scoped>
.burger {
  position: relative;
  width: 1.625rem;
  height: 1rem;
}

.burger::before,
.burger::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  height: 3px;
  border-radius: 3px;
  background: currentColor;
}

.burger::before {
  top: 0;
  box-shadow: 0 6.5px;
}

.burger::after {
  bottom: 0;
}

.panneau[open] .burger::before {
  box-shadow: 0 0;
  transform: translateY(6.5px) rotate(45deg);
}

.panneau[open] .burger::after {
  transform: translateY(-6.5px) rotate(-45deg);
}

@media (prefers-reduced-motion: no-preference) {
  .panneau {
    clip-path: polygon(125% 0, 125% 0, 100% 100%, 100% 100%);
    transition:
      clip-path 0.5s cubic-bezier(0.65, 0, 0.35, 1),
      display 0.5s allow-discrete,
      overlay 0.5s allow-discrete;
  }

  .panneau[open] {
    clip-path: polygon(0 0, 125% 0, 100% 100%, -25% 100%);
  }

  .burger::before,
  .burger::after {
    transition:
      transform 0.4s var(--ease-doux),
      box-shadow 0.2s;
  }

  .panneau[open] .entree {
    animation: entree 0.6s var(--ease-doux) calc(120ms + var(--rang) * 60ms) backwards;
  }

  @starting-style {
    .panneau[open] {
      clip-path: polygon(125% 0, 125% 0, 100% 100%, 100% 100%);
    }

    .panneau[open] .burger::before {
      box-shadow: 0 6.5px;
      transform: none;
    }

    .panneau[open] .burger::after {
      transform: none;
    }
  }
}

@keyframes entree {
  from { opacity: 0; transform: translateY(1.5rem); }
}
</style>
