<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main class="max-w-7xl mx-auto px-6">
      <!-- Intestazione -->
      <div class="mb-16 text-center max-w-3xl mx-auto">
        <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Certificazioni</h1>
        <p class="text-xl text-gray-600 leading-relaxed">
          La qualità e la sicurezza sono alla base di ogni nostro impianto. Operiamo secondo i più rigidi standard internazionali, garantendo affidabilità ai nostri partner.
        </p>
      </div>

      <!-- Griglia Certificazioni -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        
        <!-- Card ISO 9001 -->
        <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col items-center text-center group">
          <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">ISO 9001:2015</h3>
          <p class="text-gray-500 text-sm mb-8 flex-grow">Sistema di Gestione per la Qualità. Garanzia di processi aziendali controllati ed efficienti.</p>
          <a href="/certificati/iso-9001.pdf" target="_blank" class="w-full py-3 px-4 bg-gray-50 text-brand-600 font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2">
            Visualizza PDF
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>

        <!-- Card SOA -->
        <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col items-center text-center group">
          <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">Attestazione SOA</h3>
          <p class="text-gray-500 text-sm mb-8 flex-grow">Certificazione obbligatoria per la partecipazione a gare d'appalto per l'esecuzione di lavori pubblici.</p>
          <a href="/certificati/soa.pdf" target="_blank" class="w-full py-3 px-4 bg-gray-50 text-brand-600 font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2">
            Visualizza PDF
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>

        <!-- Card IQNET -->
        <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col items-center text-center group">
          <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">IQNET</h3>
          <p class="text-gray-500 text-sm mb-8 flex-grow">Riconoscimento internazionale del nostro sistema di gestione aziendale.</p>
          <a href="/certificati/iqnet.pdf" target="_blank" class="w-full py-3 px-4 bg-gray-50 text-brand-600 font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2">
            Visualizza PDF
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>

        <!-- Card IMQ -->
        <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col items-center text-center group">
          <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">IMQ</h3>
          <p class="text-gray-500 text-sm mb-8 flex-grow">Istituto Italiano del Marchio di Qualità. Garanzia di sicurezza e affidabilità tecnica.</p>
          <a href="/certificati/imq.pdf" target="_blank" class="w-full py-3 px-4 bg-gray-50 text-brand-600 font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2">
            Visualizza PDF
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>

        <!-- Card TÜV -->
        <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col items-center text-center group">
          <div class="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">TÜV</h3>
          <p class="text-gray-500 text-sm mb-8 flex-grow">Certificazione di enti terzi indipendenti per la conformità agli standard internazionali.</p>
          <a href="/certificati/tuv.pdf" target="_blank" class="w-full py-3 px-4 bg-gray-50 text-brand-600 font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2">
            Visualizza PDF
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </a>
        </div>

      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Certificazioni | SIC Tecnologie',
  meta: [
    { name: 'description', content: 'Le certificazioni di qualità di SIC Tecnologie: ISO 9001, SOA, IQNET, IMQ, TÜV.' }
  ]
})
</script>