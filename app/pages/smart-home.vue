<template>
  <div class="bg-white min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main>
      <div class="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold text-brand-900 mb-6 tracking-tight">Smart Home</h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Prendi il controllo della tua casa. Illuminazione, clima, sicurezza ed energia gestiti in un unico ecosistema intelligente e intuitivo.
        </p>
      </div>

      <!-- Feature 1 -->
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Controllo Totale, ovunque tu sia</h3>
          <p class="text-gray-600">
            Grazie alle interfacce di ultima generazione e alle app dedicate, puoi gestire la tua abitazione dallo smartphone o tramite comandi vocali (Alexa, Google Assistant). Dalla regolazione delle luci alla chiusura delle tapparelle, tutto risponde ai tuoi comandi.
          </p>
        </div>
        <div class="h-80 bg-slate-100 rounded-2xl flex items-center justify-center text-gray-400">
           <span>[ Immagine App o Touchscreen ]</span>
        </div>
      </div>

      <!-- Feature 2 (Invertita) -->
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div class="h-80 bg-slate-100 rounded-2xl flex items-center justify-center text-gray-400 order-2 md:order-1">
           <span>[ Immagine Termostato Smart ]</span>
        </div>
        <div class="order-1 md:order-2">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Efficienza e Risparmio Energetico</h3>
          <p class="text-gray-600">
            I nostri sistemi domotici monitorano costantemente i consumi della tua casa. Il riscaldamento si adatta automaticamente alle tue abitudini e alla temperatura esterna, spegnendosi quando esci o apri le finestre, riducendo gli sprechi e abbattendo i costi in bolletta.
          </p>
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Smart Home & Domotica | SIC Tecnologie'
})
</script>