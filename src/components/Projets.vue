<template>
  <section class="choix relative isolate flex flex-col overflow-clip pt-16 pb-12 md:justify-between md:pt-12">
    <h2 v-reveal class="titre-section mx-auto w-full max-w-7xl px-5 md:px-10">Mes projets</h2>

    <div class="scene relative -z-10 mt-8 aspect-4/3 md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:w-[70%]" aria-hidden="true">
      <img v-for="(projet, i) in projets" :key="projet.nom" :src="`/images/${projet.image}`" alt="" width="1400" height="680" loading="lazy" :class="{ actif: i === actif, precedent: i === precedent }" />
    </div>

    <div class="mx-auto -mt-6 w-full max-w-7xl px-5 md:mt-8 md:px-10">
      <div v-reveal class="grid items-end" aria-live="polite">
        <article v-for="(projet, i) in projets" :key="projet.nom" class="fiche col-start-1 row-start-1" :class="{ invisible: i !== actif }">
          <h3 class="text-[clamp(2.75rem,min(6.5vw,11svh),5.5rem)] leading-[0.95] font-extrabold">{{ projet.nom }}</h3>
          <p class="mt-4 text-xl">{{ projet.description }}</p>
          <a :href="projet.lien" target="_blank" rel="noopener noreferrer" :aria-label="`Voir le site ${projet.nom} (nouvel onglet)`" class="lien mt-2 inline-block py-2 text-lg font-bold">Voir le site</a>
        </article>
      </div>

      <ul v-reveal="100" class="vignettes -mx-2 mt-6 flex gap-4 overflow-x-auto p-2 motion-safe:scroll-smooth" @keydown.left.prevent="choisir(actif - 1)" @keydown.right.prevent="choisir(actif + 1)">
        <li v-for="(projet, i) in projets" :key="projet.nom" class="flex-[1_0_9.5rem]">
          <button ref="boutons" type="button" :aria-current="i === actif" class="group w-full cursor-pointer text-left font-bold text-discret aria-[current=true]:text-primary" @click="choisir(i)">
            <span class="mb-2.5 block aspect-video overflow-hidden rounded-xl border-3 border-bordure transition duration-500 ease-doux group-aria-[current=true]:-translate-y-1.5 group-aria-[current=true]:border-primary">
              <img :src="`/images/${projet.image}`" alt="" width="1400" height="680" loading="lazy" class="size-full object-cover brightness-55 transition duration-500 group-hover:brightness-100 group-aria-[current=true]:brightness-100" />
            </span>
            {{ projet.nom }}
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const projets = [
  {
    nom: 'LennyFit',
    image: 'LennyFit.webp',
    lien: 'https://www.lennyfit.fr',
    description: 'Site vitrine pour un coach sportif',
  },
  {
    nom: 'Oseille',
    image: 'Oseille.webp',
    lien: 'https://mahegwendal.github.io/Oseille_Demo/',
    description: "Application web et mobile pour suivre ses dépenses.",
  },
  {
    nom: 'Instant Geek',
    image: 'InstantGeek.webp',
    lien: 'https://instantgeek.netlify.app',
    description: 'Faux site de vente de clés de jeux',
  },
  {
    nom: 'Dawan Skills',
    image: 'Dawan_Skills.webp',
    lien: 'https://skills.dawan.fr/#/',
    description: "Site d'apprentissage via des quiz",
  },
  {
    nom: 'Clair Obscur',
    image: 'COE33.webp',
    lien: 'https://mahegwendal.github.io/Clair_Obscur_fake_store_front/',
    description: 'Une fois par an, la Peintresse se réveille...',
  },
  
]

const actif = ref(0)
const precedent = ref(null)
const boutons = ref([])

function choisir(i) {
  if (i === actif.value || !projets[i]) return
  precedent.value = actif.value
  actif.value = i
  boutons.value[i].focus({ preventScroll: true })
  boutons.value[i].scrollIntoView({ block: 'nearest', inline: 'center' })
}
</script>

<style scoped>
.scene img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  visibility: hidden;
}

.scene .precedent {
  visibility: visible;
}

.scene .actif {
  z-index: 1;
  visibility: visible;
}

.scene::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(to top, var(--color-base-100), transparent 45%);
}

.vignettes {
  scrollbar-width: none;
}

@media (min-width: 48rem) {
  .choix {
    min-height: clamp(35rem, calc(100svh - 5rem), 54rem);
  }

  .scene::after {
    background:
      linear-gradient(to right, var(--color-base-100), rgb(14 6 25 / 0.94) 28%, transparent 62%),
      linear-gradient(to top, var(--color-base-100) 10%, rgb(14 6 25 / 0.7) 28%, transparent 48%),
      linear-gradient(to bottom, var(--color-base-100), transparent 22%);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .scene .actif {
    animation: volet 0.9s var(--ease-doux);
  }

  .fiche:not(.invisible) {
    animation: entree 0.7s var(--ease-doux);
  }
}

@keyframes volet {
  from { clip-path: polygon(125% 0, 125% 0, 100% 100%, 100% 100%); }
  to { clip-path: polygon(0 0, 125% 0, 100% 100%, -25% 100%); }
}

@keyframes entree {
  from { opacity: 0; transform: translateX(-2.25rem); }
}
</style>
