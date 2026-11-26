export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  
  // Diciamo a Nuxt di caricare il CSS globale
  css: ['~/assets/css/main.css'],
  
  app: {
    // Attiviamo le animazioni di transizione tra le pagine (.page-enter-active)
    pageTransition: { name: 'page', mode: 'out-in' },
    
    head: {
      title: 'SIC Tecnologie | Impianti Elettrici e Domotica',
      meta: [
        { name: 'description', content: 'Integrazione di sistemi elettrici, domotica smart home e soluzioni industriali KNX.' }
      ],
      script: [
        {
          id: 'Cookiebot',
          src: 'https://consent.cookiebot.com/uc.js',
          'data-cbid': '00000000-0000-0000-0000-000000000000', // SOSTITUISCI CON IL TUO ID COOKIEBOT
          'data-blockingmode': 'auto',
          type: 'text/javascript'
        }
      ]
    }
  },
  
  // Opzione Nuxt 4 compatibilità
  future: {
    compatibilityVersion: 4,
  },
})