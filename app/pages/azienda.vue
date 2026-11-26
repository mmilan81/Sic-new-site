<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main class="max-w-7xl mx-auto px-6">
      <!-- Intestazione Pagina -->
      <div class="mb-16">
        <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Chi Siamo</h1>
        <p class="text-xl text-gray-600 max-w-3xl leading-relaxed">
          SIC Tecnologie Srl è il partner di riferimento per la sicurezza e l'integrazione di sistemi. Progettiamo impianti facilmente gestibili, con una forte attenzione all'estetica per garantire, ad esempio, sistemi di rivelazione invisibili e perfettamente integrati.
        </p>
      </div>

      <!-- Sezione Immagine e Testo -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div class="h-[500px] bg-gray-200 rounded-3xl overflow-hidden relative shadow-lg">
          <!-- Immagine temporanea premium per l'anteprima -->
          <img src="https://images.unsplash.com/photo-1541884053368-2d14f3e1a0b3?q=80&w=1200&auto=format&fit=crop" alt="Installazione in cantiere" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-brand-900/60 to-transparent"></div>
          <div class="absolute bottom-8 left-8 text-white">
            <p class="font-bold text-lg">Supporto diretto in cantiere</p>
            <p class="text-brand-100 text-sm">Al fianco degli installatori, dall'inizio alla fine.</p>
          </div>
        </div>
        
        <div>
          <h2 class="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">La nostra missione</h2>
          <h3 class="text-3xl font-bold text-gray-900 mb-6">Al fianco dei professionisti.</h3>
          <p class="text-gray-600 mb-6">
            Forniamo agli installatori un supporto completo per la realizzazione degli impianti con un <strong>servizio gratuito in cantiere</strong>, che permette di seguire il progetto fin dalle fasi iniziali per prevenire errori e ottimizzare i tempi.
          </p>
          
          <h4 class="text-lg font-bold text-gray-900 mt-8 mb-4">Le Nostre Soluzioni</h4>
          <ul class="space-y-4">
            <li class="flex items-start text-gray-800 font-medium">
              <svg class="w-6 h-6 text-brand-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              <div>
                <span class="block font-bold">Sicurezza e Sistemi Nebbiogeni</span>
                <span class="text-sm text-gray-500 font-normal">Protezione perimetrale, TVCC e sistemi attivi di ultima generazione.</span>
              </div>
            </li>
            <li class="flex items-start text-gray-800 font-medium">
              <svg class="w-6 h-6 text-brand-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path></svg>
              <div>
                <span class="block font-bold">Prevenzione Antincendio</span>
                <span class="text-sm text-gray-500 font-normal">Manutenzione certificata e autorizzata dai Vigili del Fuoco.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Certificazioni -->
      <div class="bg-white rounded-3xl p-10 md:p-16 shadow-sm border border-gray-100 mt-12">
        <div class="text-center mb-10">
          <h3 class="text-2xl font-bold text-gray-900 mb-2">Qualità Certificata</h3>
          <p class="text-gray-500">Garantiamo i più alti standard operativi e di sicurezza.</p>
        </div>
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            
            <a href="/certificati/iso-9001.pdf" target="_blank" class="flex items-center gap-2 font-black text-gray-400 text-xl md:text-2xl tracking-widest hover:text-brand-600 transition-colors cursor-pointer" title="Scarica PDF">
              ISO 9001:2015
              <svg class="w-5 h-5 opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
            
            <a href="/certificati/soa.pdf" target="_blank" class="flex items-center gap-2 font-black text-gray-400 text-xl md:text-2xl tracking-widest hover:text-brand-600 transition-colors cursor-pointer" title="Scarica PDF">
              SOA
              <svg class="w-5 h-5 opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
            
            <a href="/certificati/iqnet.pdf" target="_blank" class="flex items-center gap-2 font-black text-gray-400 text-xl md:text-2xl tracking-widest hover:text-brand-600 transition-colors cursor-pointer" title="Scarica PDF">
              IQNET
              <svg class="w-5 h-5 opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
            
            <a href="/certificati/imq.pdf" target="_blank" class="flex items-center gap-2 font-black text-gray-400 text-xl md:text-2xl tracking-widest hover:text-brand-600 transition-colors cursor-pointer" title="Scarica PDF">
              IMQ
              <svg class="w-5 h-5 opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
            
            <a href="/certificati/tuv.pdf" target="_blank" class="flex items-center gap-2 font-black text-gray-400 text-xl md:text-2xl tracking-widest hover:text-brand-600 transition-colors cursor-pointer" title="Scarica PDF">
              TÜV
              <svg class="w-5 h-5 opacity-0 hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
            
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'L\'Azienda | SIC Tecnologie',
  meta: [
    { name: 'description', content: 'SIC Tecnologie Srl: esperti in sicurezza, domotica e antincendio con sede a Vicenza. Supporto gratuito in cantiere.' }
  ]
})
</script>