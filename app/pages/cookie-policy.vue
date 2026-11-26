<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main class="max-w-4xl mx-auto px-6">
      <div class="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-gray-100">
        <h1 class="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8">Cookie Policy</h1>
        
        <div class="prose prose-blue max-w-none text-gray-600 mb-8">
          <p class="mb-4">
            Questo sito web utilizza i cookie per personalizzare i contenuti e gli annunci, fornire le funzioni dei social media e analizzare il nostro traffico. Inoltre forniamo informazioni sul modo in cui utilizzi il nostro sito ai nostri partner che si occupano di analisi dei dati web, pubblicità e social media.
          </p>
          <p class="mb-4">
            Di seguito puoi visualizzare il dettaglio dei cookie utilizzati e gestire le tue preferenze in qualsiasi momento.
          </p>
        </div>

        <!-- Dichiarazione Cookiebot Automatica -->
        <div class="mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Dichiarazione dei Cookie</h2>
          <!-- Cookiebot inserirà il testo dinamico qua dentro -->
          <div id="cookiebot-declaration-container">
            <script id="CookieDeclaration" src="https://consent.cookiebot.com/00000000-0000-0000-0000-000000000000/cd.js" type="text/javascript" async></script>
          </div>
        </div>
        
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
// Anche qui ricordati di sostituire gli 00000000... nello <script> qui sopra con il tuo ID di Cookiebot!
useHead({
  title: 'Cookie Policy | SIC Tecnologie',
  meta: [{ name: 'robots', content: 'noindex, follow' }]
})
</script>