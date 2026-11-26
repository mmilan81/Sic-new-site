<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main class="max-w-4xl mx-auto px-6">
      <div class="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-gray-100">
        <h1 class="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
        
        <div class="prose prose-blue max-w-none text-gray-600">
          <p class="mb-4">Ultimo aggiornamento: {{ new Date().toLocaleDateString('it-IT') }}</p>
          
          <h2 class="text-xl font-bold text-gray-900 mt-8 mb-4">1. Titolare del Trattamento</h2>
          <p class="mb-4">
            Il Titolare del trattamento dei dati è <strong>SIC Tecnologie Srl</strong>, con sede legale in Via Ferrari, 50 - 36100 Vicenza (VI).<br>
            Email di contatto: <a href="mailto:info@sictecnologie.it" class="text-brand-600 hover:underline">info@sictecnologie.it</a>
          </p>

          <h2 class="text-xl font-bold text-gray-900 mt-8 mb-4">2. Tipologia di dati raccolti</h2>
          <p class="mb-4">
            Fra i Dati Personali raccolti da questo Sito Web, in modo autonomo o tramite terze parti, ci sono: Cookie, Dati di utilizzo, nome, cognome, numero di telefono ed email.
            I Dati Personali possono essere liberamente forniti dall'Utente (es. tramite form di contatto) o, nel caso di Dati di Utilizzo, raccolti automaticamente durante l'uso di questo Sito Web.
          </p>

          <h2 class="text-xl font-bold text-gray-900 mt-8 mb-4">3. Finalità del trattamento</h2>
          <p class="mb-4">
            I Dati dell'Utente sono raccolti per consentire al Titolare di fornire i propri Servizi, così come per le seguenti finalità: Contattare l'Utente, Statistica e Visualizzazione di contenuti da piattaforme esterne.
          </p>

          <h2 class="text-xl font-bold text-gray-900 mt-8 mb-4">4. Diritti dell'utente</h2>
          <p class="mb-4">
            Gli Utenti possono esercitare determinati diritti con riferimento ai Dati trattati dal Titolare. In particolare, l'Utente ha il diritto di: revocare il consenso in ogni momento, opporsi al trattamento dei propri Dati, accedere ai propri Dati, verificare e chiedere la rettificazione, ottenere la limitazione del trattamento o la cancellazione.
          </p>
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Privacy Policy | SIC Tecnologie',
  meta: [{ name: 'robots', content: 'noindex, follow' }] // Spesso si evita l'indicizzazione delle pagine legali
})
</script>