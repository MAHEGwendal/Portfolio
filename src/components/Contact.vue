<template>
  <section class="contact relative isolate overflow-clip bg-base-200">
    <img src="/images/logo.svg" alt="" width="190" height="184" loading="lazy" class="lune-contact absolute -right-6 -bottom-24 -z-10 w-72 -rotate-12 lg:-right-[4vw] lg:-bottom-[12vw] lg:w-[38vw] 2xl:-bottom-48 2xl:w-[38rem]" />
    <div class="mx-auto max-w-7xl px-5 pt-24 pb-56 md:px-10 lg:py-36">
      <h2 v-reveal class="text-[clamp(3rem,9vw,7rem)] leading-none font-extrabold">Discutons !</h2>
      <p v-reveal="100" class="mt-8 max-w-[55ch] text-lg leading-relaxed md:text-xl">
        Une question, un projet ou juste envie d'échanger ? Écrivez-moi, je suis ouvert à toute
        discussion.
      </p>
      <div v-reveal="200" class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
        <a href="mailto:mahegwendal8@gmail.com" class="btn btn-primary btn-lg">M'écrire un e-mail</a>
        <a href="https://github.com/MAHEGwendal" target="_blank" rel="noopener noreferrer" class="lien py-2 text-lg font-bold">GitHub</a>
        <a href="https://www.linkedin.com/in/gwendal-mah%C3%A9-72ab202b7/" target="_blank" rel="noopener noreferrer" class="lien py-2 text-lg font-bold">LinkedIn</a>
      </div>
    </div>
  </section>
</template>
