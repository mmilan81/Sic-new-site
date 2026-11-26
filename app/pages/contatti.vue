<template>
  <div class="bg-slate-50 min-h-screen pt-28 pb-20">
    <TheHeader />
    
    <main class="max-w-7xl mx-auto px-6">
      <div class="mb-16 text-center max-w-2xl mx-auto">
        <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Contatti</h1>
        <p class="text-xl text-gray-600">
          Hai bisogno di un preventivo gratuito o di assistenza tecnica? Il nostro team a Vicenza è a tua disposizione.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        <!-- Info di Contatto (Sinistra) -->
        <div class="lg:col-span-2 bg-brand-900 text-white p-10 md:p-12 relative overflow-hidden">
          <div class="absolute -top-24 -right-24 w-64 h-64 bg-brand-800 rounded-full blur-3xl opacity-50"></div>
          
          <h3 class="text-2xl font-bold mb-8 relative z-10">SIC Tecnologie Srl</h3>
          
          <div class="space-y-8 relative z-10">
            <div class="flex items-start">
              <svg class="w-6 h-6 text-brand-400 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <div>
                <h4 class="font-semibold text-brand-100 mb-1">Sede Operativa</h4>
                <p class="text-gray-300">Via Ferrari, 50<br />36100 Vicenza (VI)</p>
              </div>
            </div>

            <div class="flex items-start">
              <svg class="w-6 h-6 text-brand-400 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              <div>
                <h4 class="font-semibold text-brand-100 mb-1">Telefono</h4>
                <p class="text-gray-300 text-lg">0444.530002</p>
              </div>
            </div>

            <div class="flex items-start">
              <svg class="w-6 h-6 text-brand-400 mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <div>
                <h4 class="font-semibold text-brand-100 mb-1">Orari Apertura</h4>
                <p class="text-gray-300">Lunedì - Giovedì<br />07:30 - 12:30 / 14:00 - 18:00</p>
              </div>
            </div>
          </div>
          
          <div class="mt-16 pt-8 border-t border-brand-800 text-sm text-brand-200 relative z-10">
            <p>Capitale Sociale: € 50.000,00 I.V.</p>
            <p>Certificata ISO 9001:2015</p>
          </div>
        </div>

        <!-- Form di Contatto (Destra) -->
        <div class="lg:col-span-3 p-10 md:p-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-6">Inviaci una richiesta</h3>
          
          <!-- Messaggio di Successo -->
          <div v-if="status === 'success'" class="p-6 bg-green-50 border border-green-200 rounded-2xl text-green-800 mb-6">
            <h4 class="font-bold text-lg mb-1">Messaggio inviato con successo!</h4>
            <p class="text-sm">Grazie per averci contattato. Il nostro ufficio tecnico ti risponderà al più presto.</p>
            <button @click="status = 'idle'" class="mt-4 text-sm font-semibold underline hover:text-green-950">
              Invia un altro messaggio
            </button>
          </div>

          <!-- Form -->
          <form v-else class="space-y-6" @submit.prevent="submitForm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nome e Cognome</label>
                <input v-model="form.name" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="Mario Rossi" required>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input v-model="form.email" type="email" class="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="mario@email.com" required>
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Oggetto</label>
              <select v-model="form.subject" class="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors">
                <option value="Richiesta preventivo gratuito">Richiesta preventivo gratuito</option>
                <option value="Assistenza impianti in cantiere">Assistenza impianti in cantiere</option>
                <option value="Informazioni generali">Informazioni generali</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Messaggio</label>
              <textarea v-model="form.message" rows="4" class="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors" placeholder="Scrivi qui la tua richiesta..." required></textarea>
            </div>
            
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <input id="privacy" v-model="form.privacy" type="checkbox" class="w-4 h-4 text-brand-600 bg-gray-100 border-gray-300 rounded focus:ring-brand-500" required>
              </div>
              <label for="privacy" class="ml-2 text-sm text-gray-600">
                Ho letto l'informativa sulla privacy e acconsento al trattamento dei dati.
              </label>
            </div>

            <!-- Messaggio di Errore -->
            <p v-if="status === 'error'" class="text-sm text-red-600 font-medium">
              Si è verificato un errore durante l'invio. Riprova o contattaci telefonicamente allo 0444.530002.
            </p>

            <button 
              type="submit" 
              :disabled="status === 'loading'"
              class="bg-brand-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-700 transition-colors w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span v-if="status === 'loading'">Invio in corso...</span>
              <span v-else>Invia Messaggio</span>
            </button>
          </form>
        </div>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

useHead({
  title: 'Contatti e Preventivi | SIC Tecnologie'
})

// INSERISCI QUI LA TUA CHIAVE RICEVUTA DA WEB3FORMS
const ACCESS_KEY = 'a3b110f5-e299-4538-a4b9-7a0250dd8661'

const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')

const form = reactive({
  name: '',
  email: '',
  subject: 'Richiesta preventivo gratuito',
  message: '',
  privacy: false
})

const submitForm = async () => {
  status.value = 'loading'
  
  try {
    // $fetch è il client HTTP nativo di Nuxt (non serve installare axios)
    const response: any = await $fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: {
        access_key: ACCESS_KEY,
        from_name: 'Sito Web SIC Tecnologie',
        subject: `[Sito Web] ${form.subject} - da ${form.name}`,
        name: form.name,
        email: form.email,
        message: form.message
      }
    })

    if (response.success) {
      status.value = 'success'
      // Resettiamo i campi
      form.name = ''
      form.email = ''
      form.message = ''
      form.privacy = false
    } else {
      status.value = 'error'
    }
  } catch (err) {
    status.value = 'error'
  }
}
</script>