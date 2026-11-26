<template>
  <div class="bg-white min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main>
      <div class="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold text-brand-900 mb-6 tracking-tight">Building Automation</h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Progettiamo e integriamo sistemi di supervisione avanzati per il settore terziario, uffici e hotellerie, basati sullo standard mondiale KNX.
        </p>
      </div>

      <div class="max-w-7xl mx-auto px-6">
        <!-- Feature 1: Controllo Centralizzato -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 class="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">Gestione Integrata</h2>
            <h3 class="text-3xl font-bold text-gray-900 mb-6">Un unico centro di controllo.</h3>
            <p class="text-gray-600 mb-6">
              Integriamo illuminazione (DALI), termoregolazione, controllo accessi e allarmi tecnici in un'unica interfaccia di supervisione. Che si tratti di un complesso di uffici o di una struttura alberghiera, la gestione diventa centralizzata, intuitiva e accessibile anche da remoto.
            </p>
          </div>
          <div class="h-80 bg-slate-100 rounded-3xl flex items-center justify-center text-gray-400 border border-slate-200 shadow-sm">
             <span>[ Immagine Software Supervisione / Ufficio ]</span>
          </div>
        </div>

        <!-- Feature 2: Risparmio ed Efficienza -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div class="h-80 bg-brand-900 rounded-3xl flex items-center justify-center text-brand-300 shadow-lg order-2 md:order-1 relative overflow-hidden">
             <div class="absolute inset-0 bg-gradient-to-tr from-brand-950 to-brand-800"></div>
             <span class="relative z-10">[ Immagine Sensori KNX / Termostato ]</span>
          </div>
          <div class="order-1 md:order-2">
            <h2 class="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">Efficienza Energetica</h2>
            <h3 class="text-3xl font-bold text-gray-900 mb-6">Taglia i costi operativi.</h3>
            <p class="text-gray-600 mb-6">
              L'automazione intelligente permette di abbattere drasticamente gli sprechi. Sensori di presenza e luminosità regolano automaticamente luci e clima solo dove e quando serve, garantendo il massimo comfort agli occupanti e il massimo risparmio per la struttura.
            </p>
          </div>
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Building Automation e KNX | SIC Tecnologie'
})
</script>