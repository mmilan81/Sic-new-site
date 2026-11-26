<template>
  <section class="py-24 px-6 md:px-12 max-w-7xl mx-auto">
    <div class="mb-16 md:flex justify-between items-end">
      <div class="max-w-2xl">
        <h2 class="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">Le nostre competenze</h2>
        <h3 class="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">Soluzioni integrate per ogni settore.</h3>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div v-for="service in services" :key="service.id" class="group cursor-pointer bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
        <div class="h-64 bg-gray-200 overflow-hidden relative flex items-center justify-center text-gray-400">
          <span>[ Immagine {{ service.title }} ]</span>
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        <div class="p-8">
          <h4 class="text-xl font-bold text-gray-900 mb-3">{{ service.title }}</h4>
          <p class="text-gray-600 line-clamp-3">{{ service.description }}</p>
          <div class="mt-6 flex items-center text-brand-600 font-medium text-sm">
            <span class="group-hover:mr-2 transition-all duration-300">Scopri di più</span>
            <svg class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const services = ref([
  { id: 1, title: 'Smart Home & Domotica', description: 'Sistemi intelligenti per il controllo di illuminazione, clima e sicurezza. Partner Bticino e Vimar.' },
  { id: 2, title: 'Building Automation KNX', description: 'Gestione automatizzata degli edifici tramite lo standard mondiale KNX per massima efficienza energetica.' },
  { id: 3, title: 'Impianti Elettrici Industriali', description: 'Progettazione e realizzazione di quadri elettrici, cabine di trasformazione e reti di distribuzione.' }
])
</script>
