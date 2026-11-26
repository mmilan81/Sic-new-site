<template>
  <section class="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
    <video autoplay loop muted playsinline class="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-60">
      <source :src="videoUrl" type="video/mp4" />
    </video>
    <div class="absolute inset-0 bg-black/40 z-10"></div>
    <div class="relative z-20 text-center text-white px-4 max-w-4xl mx-auto flex flex-col items-center mt-20">
      <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">{{ title }}</h1>
      <p class="text-xl md:text-2xl font-light text-gray-200 mb-10 max-w-2xl">{{ subtitle }}</p>
      <button class="group relative px-8 py-4 bg-transparent border border-white text-white uppercase tracking-widest text-sm font-semibold overflow-hidden transition-all hover:text-black">
        <span class="relative z-10">{{ ctaText }}</span>
        <div class="absolute inset-0 h-full w-0 bg-white transition-all duration-300 ease-out group-hover:w-full z-0"></div>
      </button>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
  ctaText: String,
  videoUrl: String
})
</script>
