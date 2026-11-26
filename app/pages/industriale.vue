<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main>
      <div class="max-w-7xl mx-auto px-6 mb-20">
        <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Settore Industriale</h1>
        <p class="text-xl text-gray-600 max-w-3xl leading-relaxed">
          Dal cablaggio strutturato alla realizzazione di cabine di trasformazione MT/BT. Supportiamo le industrie con impianti elettrici sicuri, certificati e progettati per la continuità operativa.
        </p>
      </div>

      <div class="max-w-7xl mx-auto px-6">
        <!-- Grid Servizi Industriali -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          
          <div class="bg-white p-10 rounded-3xl shadow-soft border border-gray-100 hover:shadow-lg transition-shadow">
            <div class="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Quadri Elettrici</h3>
            <p class="text-gray-600">Progettazione, assemblaggio e cablaggio di quadri di distribuzione Power Center e quadri di automazione bordo macchina, conformi alle normative vigenti.</p>
          </div>

          <div class="bg-white p-10 rounded-3xl shadow-soft border border-gray-100 hover:shadow-lg transition-shadow">
            <div class="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Cabine MT/BT</h3>
            <p class="text-gray-600">Realizzazione e manutenzione di cabine di trasformazione Media/Bassa Tensione, con interventi programmati per garantire l'affidabilità dell'impianto.</p>
          </div>

          <div class="bg-white p-10 rounded-3xl shadow-soft border border-gray-100 hover:shadow-lg transition-shadow">
            <div class="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Manutenzione & Revamping</h3>
            <p class="text-gray-600">Ammodernamento di impianti obsoleti (revamping) e piani di manutenzione preventiva per ridurre al minimo i fermi macchina e ottimizzare la produzione.</p>
          </div>
          
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Impianti Elettrici Industriali | SIC Tecnologie'
})
</script>