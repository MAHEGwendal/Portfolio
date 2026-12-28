<template>
  <section class="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:py-36">
    <h2 v-reveal class="titre-section">Compétences</h2>

    <div v-for="groupe in groupes" :key="groupe.nom" class="mt-14 grid gap-6 border-t border-bordure/50 pt-8 lg:grid-cols-[16rem_1fr]">
      <h3 v-reveal class="text-2xl font-bold">{{ groupe.nom }}</h3>
      <ul class="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        <li v-for="(outil, i) in groupe.outils" :key="outil.nom" v-reveal="i * 50" class="group flex items-center gap-4">
          <img :src="`/images/${outil.image}`" alt="" width="40" height="40" loading="lazy" class="size-10 transition-transform duration-500 ease-doux group-hover:-translate-y-1" />
          <span class="text-lg">{{ outil.nom }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const groupes = [
  {
    nom: 'Langages',
    outils: [
      { nom: 'Java', image: 'java.svg' },
      { nom: 'TypeScript', image: 'Typescript.svg' },
      { nom: 'HTML / CSS', image: 'html.svg' },
      { nom: 'JavaScript', image: 'javascript.svg' },
      { nom: 'SQL', image: 'sql.svg' },
      { nom: 'PHP', image: 'php.svg' },
      { nom: 'C/C++', image: 'cpp.svg' },
      { nom: 'Python', image: 'Python.svg' },
    ],
  },
  {
    nom: 'Frameworks et librairies',
    outils: [
      { nom: 'Angular', image: 'angular.svg' },
      { nom: 'Vue JS', image: 'vue.svg' },
      { nom: 'React', image: 'react.svg' },
      { nom: 'Spring', image: 'spring.svg' },
      { nom: 'Lombok', image: 'lombok.svg' },
      { nom: 'Maven', image: 'maven.svg' },
      { nom: 'Tailwind CSS', image: 'tailwind.svg' },
      { nom: 'Bootstrap', image: 'Bootstrap.svg' },
    ],
  },
  {
    nom: 'Outils et plateformes',
    outils: [
      { nom: 'IntelliJ', image: 'IntelliJ.svg' },
      { nom: 'VS Code', image: 'vscode.svg' },
      { nom: 'Eclipse', image: 'eclipse.svg' },
      { nom: 'Git', image: 'Git.svg' },
      { nom: 'GitLab', image: 'GitLab.svg' },
      { nom: 'GitHub', image: 'github.svg' },
      { nom: 'Postman', image: 'postman.svg' },
      { nom: 'SonarQube', image: 'Sonar.svg' },
      { nom: 'Figma', image: 'figma.svg' },
      { nom: 'Firebase', image: 'firebase.svg' },
    ],
  },
]
</script>
