<template>
  <section>
    <div class="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-36">
      <div>
        <h2 v-reveal class="titre-section">À propos</h2>
        <div v-reveal="100" class="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed">
          <p>
            Développeur passionné et autodidacte, je suis en Mastère Développeur Fullstack à Sup de Vinci, à Nantes.
            Je me forme à la conception et au développement d'applications, côté backend comme côté frontend.
          </p>
          <p>
            Curieux et motivé, j'aime apprendre sur des projets concrets et relever de nouveaux défis techniques. Mon
            alternance me permet de mettre mes connaissances en pratique et de continuer à progresser.
          </p>
        </div>
      </div>

      <dl class="self-end">
        <div v-for="(qualite, i) in qualites" :key="qualite.nom" v-reveal="i * 80" class="border-t border-bordure/50 py-6">
          <dt class="font-display text-2xl font-bold">{{ qualite.nom }}</dt>
          <dd class="mt-1 text-discret">{{ qualite.detail }}</dd>
        </div>
      </dl>
    </div>

    <div class="bg-base-200">
      <div class="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:py-32">
        <h2 v-reveal class="titre-section">Formations</h2>
        <div class="parcours relative mt-14 pl-8 md:pl-12">
          <div class="absolute inset-y-0 left-0 w-0.5 bg-bordure/50" aria-hidden="true"></div>
          <div class="parcours-ligne absolute inset-y-0 left-0 w-0.5 bg-primary" aria-hidden="true"></div>
          <ol>
            <li v-for="formation in formations" :key="formation.nom" v-reveal class="grid gap-x-10 gap-y-1 py-6 md:grid-cols-[10rem_1fr]">
              <p class="font-display text-lg font-semibold text-primary">{{ formation.dates }}</p>
              <div>
                <h3 class="text-xl font-bold md:text-2xl">{{ formation.nom }}</h3>
                <p class="mt-1 text-discret">{{ formation.lieu }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const qualites = [
  { nom: 'Code propre', detail: 'Un code lisible, facile à maintenir et à faire évoluer' },
  { nom: 'Applications web', detail: 'Du backend au frontend' },
  { nom: 'Autonomie et adaptabilité', detail: "Je m'adapte vite à un nouvel environnement" },
  { nom: 'Design responsive', detail: "Des interfaces pensées d'abord pour le mobile, en soignant l'UI et l'UX" },
]

const formations = [
  { dates: '2026-2028', nom: 'Mastère Développeur Fullstack - Bac+5', lieu: 'Sup de Vinci, Nantes' },
  { dates: '2025-2026', nom: "Titre Professionnel Concepteur Développeur d'Applications - Bac+3", lieu: 'Dawan, Nantes' },
  { dates: '2025', nom: 'POE Intégrateur Front-End', lieu: 'Dawan, Nantes' },
  { dates: '2022-2024', nom: 'BTS Systèmes Numériques option Informatique et Réseaux - Bac+2', lieu: 'Lycée Bréquigny, Rennes' },
  { dates: '2020-2022', nom: "BAC STI2D spécialité systèmes d'information et numérique", lieu: 'Lycée Lesage, Vannes' },
]
</script>
